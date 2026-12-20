#!/usr/bin/env node
/*
 * Teller – End-to-End-Tests (nur fiktive Beispieldaten).
 * Start:  node tests/run.cjs   (braucht das npm-Paket "playwright"; BROWSER=chromium oder webkit)
 * Die Claude-API wird nie aufgerufen: alle Anfragen an api.anthropic.com werden abgefangen.
 */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const ENGINE = process.env.BROWSER || 'chromium';
const engine = require('playwright')[ENGINE];
const ROOT = path.resolve(__dirname, '..');
const TYPES = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.webmanifest':'application/manifest+json'};
// Release-Schutz: app.js, sw.js und version.json müssen dieselbe Version tragen – sonst zeigt die App endlos „Neu laden“
{ const av = (fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8').match(/APP_VERSION='([^']+)'/) || [])[1],
    sv = (fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').match(/CACHE = 'teller-([^']+)'/) || [])[1],
    jv = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8')).version;
  if (!av || av !== sv || av !== jv) { console.error(`✗ Versionen passen nicht zusammen: app.js ${av} · sw.js ${sv} · version.json ${jv}`); process.exit(1); } }
let fakeVersion = null;
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  if (p === '/version.json' && fakeVersion) { r.writeHead(200, {'content-type':'application/json'}); return r.end(JSON.stringify({version:fakeVersion})); }
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, {'content-type':TYPES[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r);
});
const TINY_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const MEAL = {items:[{name:'Testgericht', menge:'1 Portion', kcal:600, eiweiss:35, kh:60, fett:22, ballast:5, ampel:'gelb'}], tipp:'Salat dazu'};
let browser, ctx, page, base, errors = [], lastAsk = null, reply = MEAL;
const results = [], ok = (c, m) => { if (!c) throw new Error(m); };
async function test(name, fn){ const t0 = Date.now(); try { await Promise.race([fn(), new Promise((_, rej) => setTimeout(() => rej(new Error('Zeitüberschreitung')), 60000))]); ok(!errors.length, 'Seitenfehler: ' + errors.join(' | ')); results.push([true, name, Date.now() - t0]); } catch (e) { results.push([false, name, e.message]); } errors = []; }
async function fresh(){
  if (ctx) await ctx.close();
  const copt = {viewport:{width:390, height:844}, isMobile:ENGINE !== 'firefox', hasTouch:true, acceptDownloads:true};
  ctx = ENGINE === 'webkit' ? await engine.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'tl-')), copt) : await browser.newContext(copt);
  await ctx.route('https://api.anthropic.com/**', r => { try { lastAsk = JSON.parse(r.request().postData() || 'null'); } catch (_) { lastAsk = null; }
    return r.fulfill({status:200, contentType:'application/json', headers:{'access-control-allow-origin':'*'}, body:JSON.stringify({content:[{type:'text', text:JSON.stringify(reply)}]})}); });
  page = ctx.pages()[0] || await ctx.newPage(); page.setDefaultTimeout(8000);
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(base); await page.waitForTimeout(700);
}
const tab = async t => { await page.click(t === 'profil' ? '#goProfil' : `nav.tabs [data-tab="${t}"]`); await page.waitForTimeout(200); };
async function setKey(){ await tab('profil'); await page.fill('#ai-key', 'sk-ant-test-0000'); await page.click('#ai-save'); await page.waitForTimeout(200); await tab('heute'); }
// Knopf direkt auslösen: in WebKit-Emulation liegt die feste Tab-Leiste beim Treffertest manchmal darüber
const clickC = async sel => { await page.$eval(sel, b => { b.scrollIntoView({block:'center'}); b.click(); }); await page.waitForTimeout(150); };
async function openEntry(){ if (!(await page.$('#sheet.on'))) { await page.$eval('[data-addslot="arbeit"]', b => b.click()); await page.waitForTimeout(400); } }
async function saveMeal(){ await page.click('#pending [data-act=save]'); await page.waitForTimeout(300); if (await page.$('[data-pl="1"]')) { await page.click('[data-pl="1"]'); await page.waitForTimeout(300); } }

(async () => {
  await new Promise(r => server.listen(0, r)); base = 'http://localhost:' + server.address().port + '/';
  browser = ENGINE === 'webkit' ? null : await engine.launch();

  await test('Start ohne Fehler, Hinweis auf Profil', async () => {
    await fresh(); ok(await page.isVisible('#setupHint'), 'Willkommenshinweis fehlt');
    ok((await page.textContent('#aiNote')).includes('API-Key'), 'Hinweis auf API-Key fehlt');
  });
  await test('Mahlzeit von Hand eintragen bleibt nach Neustart', async () => {
    await fresh(); await openEntry(); await page.fill('#desc', 'Apfel'); await clickC('#manual');
    await page.fill('#pending [data-f=kcal]', '80'); await saveMeal();
    ok((await page.textContent('#kcalBig')).trim() === '80', 'kcal nicht gezählt');
    await page.reload(); await page.waitForTimeout(800);
    ok((await page.textContent('#kcalBig')).trim() === '80', 'nach Neustart verloren');
  });
  await test('Foto schätzen über API-Key (abgefangen)', async () => {
    await fresh(); await setKey();
    await openEntry(); await page.fill('#desc', 'Testessen'); await openEntry(); await page.setInputFiles('#photo', {name:'a.png', mimeType:'image/png', buffer:TINY_PNG});
    await clickC('#analyze'); await page.waitForSelector('#pending:not([hidden]) .pos[data-i]');
    ok(lastAsk && lastAsk.messages[0].content.some(c => c.type === 'image'), 'Foto nicht an Claude geschickt');
    ok((await page.textContent('#pending')).includes('An Claude gesendet: Foto · Beschreibung'), 'Hinweis, was gesendet wurde, fehlt');
    await saveMeal(); ok((await page.textContent('#kcalBig')).trim() === '600', 'geschätzte kcal fehlen');
  });
  await test('Key bleibt nur lokal und lässt sich entfernen', async () => {
    await fresh(); await setKey(); await page.reload(); await page.waitForTimeout(800);
    ok(!(await page.textContent('#aiNote')).includes('hinterlegen'), 'Key nach Neustart weg');
    await tab('profil'); await page.click('#ai-del'); await page.waitForTimeout(200);
    ok((await page.textContent('#aiState')).includes('Noch kein Key'), 'Key nicht entfernt');
  });
  await test('Verschlüsseltes Backup und Wiederherstellen', async () => {
    await fresh(); await openEntry(); await page.fill('#desc', 'Banane'); await clickC('#manual'); await page.fill('#pending [data-f=kcal]', '105'); await saveMeal();
    await tab('profil'); await page.click('#bkBtn');
    await page.fill('#bk1', 'geheim1234'); await page.fill('#bk2', 'geheim1234'); await page.click('#bkF [type=submit]');
    await page.waitForSelector('#bkSave', {timeout:20000});
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#bkSave')]);
    const file = path.join(os.tmpdir(), 'teller-bk-' + Date.now() + '.json'); await dl.saveAs(file);
    const j = JSON.parse(fs.readFileSync(file, 'utf8')); ok(j.kind === 'encrypted' && !fs.readFileSync(file, 'utf8').includes('Banane'), 'Backup nicht verschlüsselt');
    await fresh(); await tab('profil'); await page.setInputFiles('#bkFile', file);
    await page.fill('#bu1', 'falsch'); await page.click('#buF [type=submit]'); await page.waitForTimeout(1500);
    await page.fill('#bu1', 'geheim1234'); await page.click('#buF [type=submit]'); await page.waitForTimeout(2500);
    await tab('heute'); ok((await page.textContent('#kcalBig')).trim() === '105', 'Wiederherstellen fehlgeschlagen');
  });
  await test('Update-Hinweis bei neuer Version', async () => {
    fakeVersion = '2099.01.01-1'; await fresh(); await tab('profil'); await page.click('#updCheck'); await page.waitForTimeout(500);
    ok(await page.isVisible('#updGo'), 'kein Update-Banner'); fakeVersion = null;
  });
  await test('Alle Daten löschen', async () => {
    await fresh(); await openEntry(); await page.fill('#desc', 'Brot'); await clickC('#manual'); await page.fill('#pending [data-f=kcal]', '110'); await saveMeal();
    await tab('profil'); await page.click('#wipeGo'); await page.click('#wpYes'); await page.waitForTimeout(1200);
    ok((await page.textContent('#kcalBig')).trim() === '0', 'Daten nicht gelöscht');
  });
  await test('Design wechseln und behalten', async () => {
    await fresh(); const bg = () => page.evaluate(() => getComputedStyle(document.querySelector('header.top')).backgroundColor);
    const g = await bg(); await tab('profil'); await page.click('[data-look="gruen"]'); await page.waitForTimeout(200);
    ok(await bg() !== g, 'Kräutergrün nicht übernommen'); await page.reload(); await page.waitForTimeout(700);
    ok(await page.evaluate(() => document.documentElement.dataset.look) === 'gruen', 'Design nach Neustart weg');
    await tab('profil'); await page.click('[data-look="graphit"]'); await page.waitForTimeout(200); ok(await bg() === g, 'zurück auf Graphit klappt nicht');
  });
  await test('Training: Timer startet und stoppt', async () => {
    await fresh(); await tab('training'); await page.click('#homeW summary'); await page.click('[data-prog="e10"]'); await page.waitForTimeout(500);
    ok(await page.isVisible('#tmBig'), 'Timer fehlt'); await page.click('[data-tm="stop"]'); ok(await page.isHidden('#timer'), 'Timer bleibt offen');
  });

  await test('Eigene Liste lernt und rechnet Texte um: Skyr 300 g und 2 Eier', async () => {
    await fresh(); await setKey(); reply = {items:[{name:'Skyr natur', menge:'150 g', kcal:95, eiweiss:16, kh:6, fett:0, ballast:0, ampel:'gruen'},{name:'Eier gekocht', menge:'2 Stück', kcal:155, eiweiss:13, kh:1, fett:11, ballast:0, ampel:'gruen'}], tipp:''};
    await openEntry(); await page.fill('#desc', 'Skyr und Eier'); await clickC('#analyze'); await page.waitForSelector('#pending:not([hidden]) .pos[data-i]'); await saveMeal(); reply = MEAL;
    ok((await page.textContent('#kcalBig')).trim() === '250', 'Lernen fehlgeschlagen');
    await openEntry(); await page.fill('#desc', 'Skyr natur 300 g, Eier gekocht 2 Stück'); await clickC('#manual'); await page.waitForTimeout(200);
    const k = await page.$$eval('#pending [data-f=kcal]', a => a.map(x => +x.value)); ok(k[0] === 190 && k[1] === 155, 'Werte falsch: ' + k);
    await saveMeal(); ok((await page.textContent('#kcalBig')).trim() === '595', 'Summe falsch');
  });
  await test('Favorit merken und mit einem Tipp eintragen', async () => {
    await fresh(); await openEntry(); await page.fill('#desc', 'Apfel'); await clickC('#manual'); await page.fill('#pending [data-f=kcal]', '80'); await saveMeal();
    await page.click('#meals [data-fav]'); await page.waitForTimeout(200); await openEntry(); ok(await page.isVisible('#quick [data-q^="f:"]'), 'Favorit fehlt');
    await page.click('#quick [data-q^="f:"]'); await saveMeal(); ok((await page.textContent('#kcalBig')).trim() === '160', 'Favorit nicht eingetragen');
    await page.reload(); await page.waitForTimeout(800); await openEntry(); ok(await page.isVisible('#quick [data-q^="f:"]'), 'Favorit nach Neustart weg');
  });
  await test('Krafttraining: Sätze loggen und zuletzt-Werte sehen', async () => {
    await fresh(); await tab('training'); await page.click('[data-start="ua"]'); await page.waitForTimeout(200);
    await page.fill('[data-e="0"] [data-s="0"] [data-k=kg]', '80'); await page.fill('[data-e="0"] [data-s="0"] [data-k=r]', '8'); await page.click('[data-e="0"] [data-s="0"] [data-ok]');
    await page.reload(); await page.waitForTimeout(800); await tab('training');
    ok((await page.inputValue('[data-e="0"] [data-s="0"] [data-k=kg]')) === '80', 'laufendes Training nach Neustart verloren');
    await page.click('[data-ses="done"]'); await page.waitForTimeout(300);
    ok(await page.isVisible('#wkIn'), 'kcal-Abfrage nach Training fehlt'); await page.click('#plaus [data-dx]'); await page.waitForTimeout(200);
    ok((await page.textContent('#whist')).includes('Upper A'), 'Training nicht in der Liste');
    ok((await page.textContent('#kraft')).includes('Als Nächstes: Lower A'), 'nächster Tag falsch');
    await page.click('[data-start="ua"]'); await page.waitForTimeout(200);
    ok((await page.textContent('[data-e="0"] .exh')).includes('zuletzt 80×8'), 'zuletzt-Wert fehlt');
  });
  await test('Bestwert im Training und Serie auf Heute', async () => {
    await fresh();
    await page.evaluate(async () => {
      const ds = d => d.toISOString().slice(0, 10), put = {migPrev1: true, profile: {height: 180, startW: 90, target: 85, age: 33}};
      for (let i = 1; i <= 3; i++) { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - i); const k = ds(d);
        put['day-' + k] = {date: k, meals: [{slot: 'mittag', items: [{name: 'Essen', kcal: 1200, ampel: 'gelb', eiweiss: 40}]}],
          workouts: i === 1 ? [{p: 'kraft', plan: 'ua', name: 'Upper A', min: 50, ex: [{n: 'Bankdrücken', sets: [{kg: 70, r: 8}]}]}]
                  : i === 2 ? [{p: 'kraft', plan: 'ua', name: 'Upper A', min: 50, ex: [{n: 'Bankdrücken', sets: [{kg: 80, r: 6}, {kg: 75, r: 6}]}]}] : []}; }
      const db = await new Promise((res, rej) => { const r = indexedDB.open('teller', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      await new Promise((res, rej) => { const tx = db.transaction('kv', 'readwrite'); for (const [k, v] of Object.entries(put)) tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); db.close();
    });
    await page.reload(); await page.waitForTimeout(800);
    ok(await page.isVisible('#streakLine'), 'Serie nicht sichtbar');
    ok((await page.textContent('#streakLine')).includes('3 Tage in Folge'), 'Serie falsch: ' + await page.textContent('#streakLine'));
    await tab('training'); await page.click('[data-start="ua"]'); await page.waitForTimeout(200);
    const h = await page.textContent('[data-e="0"] .exh');
    ok(h.includes('zuletzt 70×8') && h.includes('Bestwert 80×6'), 'Bestwert fehlt: ' + h);
    await page.fill('[data-e="0"] [data-s="0"] [data-k=kg]', '85'); await page.fill('[data-e="0"] [data-s="0"] [data-k=r]', '6');
    await page.click('[data-ses="done"]'); await page.waitForTimeout(300);
    ok((await page.textContent('body')).includes('Neuer Bestwert: Bankdrücken'), 'Hinweis auf neuen Bestwert fehlt');
  });
  await test('Plus-Knopf: Foto direkt schätzen', async () => {
    await fresh(); await setKey(); await tab('training');
    await page.setInputFiles('#camIn', {name:'p.png', mimeType:'image/png', buffer:TINY_PNG});
    await page.waitForSelector('#pending:not([hidden]) .pos[data-i]'); ok(await page.isVisible('#t-heute'), 'nicht zu Heute gewechselt');
  });
  await test('Speisekarte im Essen-Tab und Wochenabschluss unter Statistik', async () => {
    await fresh(); await setKey(); reply = {woche:'', tage:[{tag:['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'][new Date().getDay()], gerichte:[{name:'Poulet mit Gemüse', ampel:'gruen', kcal_klein:450, eiweiss_klein:35, kcal_gross:620, eiweiss_gross:48}], beste:0, portion:'klein', tipp:''}]};
    await tab('essen'); await page.click('#mCard summary'); await page.fill('#mText', 'Poulet mit Gemüse'); await page.click('#mGo'); await page.waitForTimeout(500);
    ok((await page.textContent('#menuOut')).includes('Poulet'), 'Karte nicht ausgewertet'); reply = MEAL;
    await tab('heute'); ok(await page.isVisible('#kToday') || new Date().getHours() >= 15, 'Tipp für heute fehlt');
    await tab('auswertung'); await page.click('[data-week]'); await page.waitForTimeout(200); ok((await page.textContent('#plaus')).includes('Wochenabschluss'), 'Wochenabschluss fehlt');
    await page.click('[data-wcoach]'); await page.waitForTimeout(300); ok((await page.textContent('#wkC')).includes('mindestens 2 Tage'), 'Hinweis zu wenig Tage fehlt im Dialog');
    await page.click('#wkOk');
  });
  await test('Wochenabschluss: Mit Claude besprechen zeigt Antwort im Dialog', async () => {
    await fresh(); await setKey();
    await page.evaluate(async () => { const put = {migPrev1: true};
      for (let i = 1; i <= 4; i++) { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - i); const k = d.toISOString().slice(0, 10); put['day-' + k] = {date: k, meals: [{slot: 'mittag', items: [{name: 'Putenschnitzel paniert', kcal: 900, ampel: 'rot', eiweiss: 40}]}], workouts: []}; }
      const db = await new Promise((res, rej) => { const r = indexedDB.open('teller', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      await new Promise((res, rej) => { const tx = db.transaction('kv', 'readwrite'); for (const [k, v] of Object.entries(put)) tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); db.close(); });
    await page.reload(); await page.waitForTimeout(800);
    reply = {gut: ['Eiweiß passt'], besser: ['Natur statt paniert, spart 250 kcal'], meiden: ['Panier'], fokus: 'Schnitzel natur statt paniert.'};
    await tab('auswertung'); await page.click('#stats [data-week]'); await page.waitForTimeout(200); await page.click('[data-wcoach]'); await page.waitForTimeout(600);
    const box = await page.textContent('#plaus'); reply = MEAL;
    ok(box.includes('Natur statt paniert') && box.includes('Schnitzel natur statt paniert.'), 'Antwort nicht im Dialog: ' + box.slice(0, 200));
    await page.click('#wkOk'); await page.waitForTimeout(200); await tab('heute'); ok((await page.textContent('main')).includes('Schnitzel natur statt paniert.'), 'Claude-Fokus nicht übernommen');
  });
  await test('Tageswerte: Gewicht, Schlaf h/min, Qualität und Stress', async () => {
    await fresh(); ok(await page.evaluate(() => document.querySelector('#dayCard').open), 'Tageswerte nicht offen, obwohl leer');
    ok((await page.textContent('#dSum')).includes('offen: Gewicht'), 'offene Punkte fehlen');
    for (const [id, v] of [['#dWeight','89,4'],['#dSleepH','7'],['#dSleepM','25'],['#dSleepS','82'],['#dStress','31']]) { await page.fill(id, v); await page.press(id, 'Tab'); await page.waitForTimeout(150); }
    await page.reload(); await page.waitForTimeout(800); const sum = await page.textContent('#dSum');
    ok(sum.includes('89,4 kg') && sum.includes('7 h 25 min') && sum.includes('Schlaf 82') && sum.includes('Stress 31'), 'Werte nicht gespeichert: ' + sum);
    ok(!(await page.evaluate(() => document.querySelector('#dayCard').open)), 'Karte bleibt offen, obwohl alles da ist');
    const prev = await page.evaluate(() => new Promise(res => { const r = indexedDB.open('teller'); r.onsuccess = () => { const d = new Date(); d.setDate(d.getDate() - 1); const k = 'day-' + new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); const g = r.result.transaction('kv').objectStore('kv').get(k); g.onsuccess = () => res(g.result); }; }));
    ok(prev && prev.stress === 31 && prev.sleepS === 82 && !prev.weight, 'Werte nicht beim Vortag gespeichert');
  });
  await test('Von Hand mit Eiweiß, KH, Fett und Ballaststoffen', async () => {
    await fresh(); await openEntry(); await page.fill('#desc', 'Proteinriegel'); await clickC('#manual');
    for (const [f, v] of [['eiweiss','20'],['kh','15'],['fett','8'],['ballast','5']]) await page.fill(`#pending [data-f=${f}]`, v);
    ok((await page.inputValue('#pending [data-f=kcal]')) === '212', 'kcal nicht aus Makros berechnet');
    await saveMeal(); await tab('essen'); ok((await page.textContent('#foods')).includes('20 g Eiweiß · 15 g KH · 8 g Fett'), 'Makros nicht gespeichert');
  });
  await test('Keine eingebaute Lebensmittel-Datenbank, Hebel statt allgemeiner Tipps', async () => {
    await fresh(); await tab('essen'); ok((await page.textContent('#foods')).includes('Noch leer'), 'Liste ist nicht leer');
    ok((await page.textContent('#hebel')).includes('Deine Hebel'), 'Hebel-Karte fehlt');
  });
  await test('Startgewicht bleibt, aktuelles Gewicht kommt aus der Messung', async () => {
    await fresh(); await tab('profil'); await page.fill('#pf-startW', '104'); await page.fill('#pf-height', '174'); await page.fill('#pf-age', '33'); await page.fill('#pf-target', '85'); await page.click('#pfSave'); await page.waitForTimeout(300);
    if (await page.$('[data-pl="1"]')) await page.click('[data-pl="1"]');
    await tab('heute'); await page.fill('#dWeight', '101,9'); await page.press('#dWeight', 'Tab'); await page.waitForTimeout(300);
    await tab('profil'); ok((await page.inputValue('#pf-startW')) === '104' && (await page.inputValue('#pf-weight')) === '101,9', 'Start- oder aktuelles Gewicht falsch');
    await tab('auswertung'); ok((await page.textContent('#stats')).includes('-2,1 kg'), 'seit Start fehlt');
    ok((await page.textContent('#stats')).includes('33,7') , 'BMI fehlt');
  });
  await test('Anteilig: Whey 50 g gelernt, 25 g halbiert', async () => {
    await fresh(); await openEntry(); await page.fill('#desc', 'Whey Protein 50 g'); await clickC('#manual');
    ok((await page.inputValue('#pending [data-f=name]')) === 'Whey Protein' && (await page.inputValue('#pending [data-f=menge]')) === '50 g', 'Menge nicht getrennt');
    for (const [f, v] of [['eiweiss','40'],['kh','0,2'],['fett','0,5']]) await page.fill(`#pending [data-f=${f}]`, v);
    await saveMeal();
    await openEntry(); await page.fill('#desc', 'Whey Protein 25 g'); await clickC('#manual');
    const g = async f => page.inputValue(`#pending [data-f=${f}]`);
    ok(await g('eiweiss') === '20' && await g('kh') === '0,1' && await g('fett') === '0,3', 'nicht anteilig: ' + [await g('eiweiss'), await g('kh'), await g('fett'), await g('kcal')]);
    await page.fill('#pending [data-f=menge]', '75 g'); ok(await g('eiweiss') === '60', 'Menge ändern rechnet nicht neu');
  });
  await test('Ohne Körperdaten: Alter und Gewicht gehen nicht an Claude', async () => {
    await fresh(); await tab('profil'); await page.fill('#pf-startW', '104'); await page.fill('#pf-age', '33'); await page.fill('#pf-height', '174'); await page.click('#pfSave'); await page.waitForTimeout(200);
    if (await page.$('[data-pl="1"]')) await page.click('[data-pl="1"]');
    await setKey(); await tab('profil'); await page.uncheck('#ai-body'); await page.waitForTimeout(200);
    reply = {hinweis:'Gut', neun:[], abend:[]}; await tab('heute'); await page.$eval('#ideasBtn', b => { b.closest('details').open = true; b.click(); }); await page.waitForTimeout(500); reply = MEAL;
    const txt = lastAsk.messages[0].content.map(c => c.text || '').join(' ');
    ok(!/33 J\.|104 kg/.test(txt), 'Körperdaten trotzdem gesendet'); ok((await page.textContent('#ideasOut')).includes('An Claude gesendet'), 'Hinweis fehlt');
  });
  await test('Teller-Ring nur unter Heute', async () => {
    await fresh(); ok(await page.isVisible('.plate'), 'Ring fehlt unter Heute'); await tab('essen'); ok(await page.isHidden('.plate'), 'Ring unter Essen sichtbar');
  });

  await test('Muster und Kraftkurve aus echten Einträgen', async () => {
    await fresh();
    await page.evaluate(async () => {
      const ds = d => d.toISOString().slice(0, 10), put = {migPrev1: true, profile: {height: 174, startW: 104, target: 85, age: 33}};
      for (let i = 1; i <= 40; i++) { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - i); const k = ds(d), short = i % 2 === 0;
        put['day-' + k] = {date: k, weight: 104 - (40 - i) * 0.05, sleepH: short ? 6 : 7.5, sleepS: 75, stress: 30,
          meals: [{slot: 'mittag', items: [{name: 'Essen', kcal: (i % 2 === 1) ? 2500 : 2000, ampel: 'gelb', eiweiss: 30}]}],
          workouts: i % 7 === 3 ? [{p: 'kraft', name: 'Upper A', min: 50, ex: [{n: 'Bankdrücken', sets: [{kg: 70 + (40 - i) / 2, r: 8}, {kg: 70, r: 6}]}]}] : []}; }
      const db = await new Promise((res, rej) => { const r = indexedDB.open('teller', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      await new Promise((res, rej) => { const tx = db.transaction('kv', 'readwrite'); for (const [k, v] of Object.entries(put)) tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); db.close();
    });
    await page.reload(); await page.waitForTimeout(800);
    await tab('auswertung'); const st = await page.textContent('#patCard');
    ok(st.includes('Schlafdauer') && st.includes('+500 kcal'), 'Schlafmuster fehlt: ' + st.slice(0, 300));
    ok(st.includes('Noch zu wenig Daten'), 'Warteliste fehlt');
    await tab('training'); const kp = await page.textContent('#kprog');
    ok(kp.includes('Kraftfortschritt') && kp.includes('Bankdrücken') && kp.includes('+'), 'Kraftkurve fehlt: ' + kp.slice(0, 200));
    ok(await page.isVisible('#ksvg'), 'Kurve nicht sichtbar');
  });

  await test('Monatsübersicht: Tage nach Ziel eingefärbt', async () => {
    await fresh();
    await page.evaluate(async () => { const put = {migPrev1: true}, now = new Date(), y = now.getFullYear(), m = now.getMonth(), pm = new Date(y, m - 1, 15);
      const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      [[3, 1900], [4, 2150], [5, 2600], [6, 600]].forEach(([dd, kc]) => { const k = key(new Date(pm.getFullYear(), pm.getMonth(), dd)); put['day-' + k] = {date: k, meals: [{slot: 'mittag', items: [{name: 'Essen', kcal: kc, ampel: 'gelb', eiweiss: 150}]}], workouts: dd === 3 ? [{p: 'ext', name: 'Lauf', min: 30}] : []}; });
      const db = await new Promise((res, rej) => { const r = indexedDB.open('teller', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      await new Promise((res, rej) => { const tx = db.transaction('kv', 'readwrite'); for (const [k, v] of Object.entries(put)) tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); db.close(); });
    await page.reload(); await page.waitForTimeout(800);
    await tab('auswertung'); ok(await page.isVisible('#monCard'), 'Monatskarte fehlt'); ok(await page.isDisabled('[data-mnav="1"]'), 'Zukunftsmonat nicht gesperrt');
    await page.click('[data-mnav="-1"]'); await page.waitForTimeout(200);
    ok(await page.$$eval('#monCard .mc.ok', a => a.length) === 1 && await page.$$eval('#monCard .mc.leicht', a => a.length) === 1 && await page.$$eval('#monCard .mc.grob', a => a.length) === 1 && await page.$$eval('#monCard .mc.un', a => a.length) === 1, 'Einfärbung falsch');
    ok(await page.$eval('#monCard .mc.grob .ms', e => e.textContent) === '++' && await page.$eval('#monCard .mc.ok .ms', e => e.textContent) === '✓', 'Symbole fehlen');
    const txt = await page.textContent('#monCard'); ok(txt.includes('33 %') && txt.includes('1 von 3'), 'Bilanz falsch: ' + txt.slice(0, 300));
    await page.click('#monCard .mc.grob'); await page.waitForTimeout(300); ok(await page.isVisible('#t-heute'), 'Tag öffnet nicht');
  });

  await test('Training-kcal als Plus aufs Tagesziel (50 %)', async () => {
    await fresh();
    const before = await page.textContent('#kcalRest'); ok(/noch 2.000/.test(before), 'Basis falsch: ' + before);
    await tab('training'); await page.click('#extW summary'); await page.fill('#exName', 'Laufen'); await page.fill('#exMin', '40'); await page.fill('#exKcal', '300'); await clickC('#exSave'); await page.waitForTimeout(200);
    await tab('heute'); const after = await page.textContent('#kcalRest'); ok(/noch 2.150/.test(after) && (await page.textContent('#kcalBonus')).includes('+150 kcal Training'), 'Plus fehlt: ' + after);
    await tab('training'); await page.click('[data-wkcal]'); await page.fill('#wkIn', '600'); await page.click('#wkOk2'); await page.waitForTimeout(200);
    await tab('heute'); ok((await page.textContent('#kcalBonus')).includes('+300 kcal Training'), 'Ändern wirkt nicht');
    await tab('profil'); await page.selectOption('#pf-burn', '0'); await page.waitForTimeout(200); await tab('heute');
    ok(await page.isHidden('#kcalBonus') && /noch 2.000/.test(await page.textContent('#kcalRest')), '0 % wirkt nicht');
  });

  await test('Tagespensum zuklappbar und gemerkt, Wasser-Knöpfe in einer Reihe', async () => {
    await fresh();
    ok(!(await page.$eval('#nutriF', e => e.open)), 'Tagespensum sollte zu sein');
    await page.$eval('#nutriF summary', e => e.click()); await page.waitForTimeout(150); await page.reload(); await page.waitForTimeout(700);
    ok(await page.$eval('#nutriF', e => e.open), 'Zustand nicht gemerkt');
    const tops = await page.$$eval('.wbtn button', a => a.map(b => Math.round(b.getBoundingClientRect().top)));
    ok(tops.length === 3 && new Set(tops).size === 1, 'Wasser-Knöpfe umgebrochen');
    const small = await page.$$eval('main button, nav button', a => a.filter(b => b.offsetParent && b.getBoundingClientRect().height > 0 && (b.getBoundingClientRect().height < 43.5 && !b.closest('.mhead,.tab-add,.tab') )).map(b => (b.id || b.className || b.textContent.trim()).slice(0, 30) + ':' + Math.round(b.getBoundingClientRect().height)));
    ok(!small.length, 'Zu kleine Knöpfe: ' + small.join(', '));
  });

  await test('Profil: alle Felder gleich breit und gleich hoch (auch Datum)', async () => {
    await fresh(); await tab('profil');
    const box = await page.$$eval('#t-profil .pf input:not([type=checkbox]):not([type=file]), #t-profil .pf select', a => a.filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [e.id || e.type, Math.round(r.width), Math.round(r.height)]; }));
    const W = new Set(box.map(x => x[1])), H = new Set(box.map(x => x[2]));
    const pl = await page.$$eval('#t-profil .pf input:not([type=checkbox]), #t-profil .pf select', a => [...new Set(a.filter(e => e.offsetParent).map(e => getComputedStyle(e).paddingLeft))]);
    ok(pl.length === 1, 'Text nicht bündig: ' + pl);
    ok(await page.$eval('#t-profil .pf input[type=checkbox]', e => e.getBoundingClientRect().width < 40), 'Checkbox aufgebläht');
    ok(box.length > 8 && W.size === 1 && H.size === 1, 'Uneinheitlich: ' + JSON.stringify(box));
  });

  if (ctx) await ctx.close(); if (browser) await browser.close(); server.close();
  let fail = 0; for (const [p, n, d] of results) { console.log((p ? '✓ ' : '✗ ') + n + (p ? '' : '  → ' + d)); if (!p) fail++; }
  console.log(`\n${results.length - fail}/${results.length} Tests ok (${ENGINE})`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
