/* Node tests: i18n parity, scenario integrity, no ads/tracking, version consistency. */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
require(path.join(root, 'assets/i18n.js'));
require(path.join(root, 'assets/scenarios.js'));
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log('FAIL', name); } }

const langs = ['zh-Hant', 'zh-Hans', 'en'];
const keys = Object.keys(window.I18N['zh-Hant']);
ok(keys.length >= 90, 'i18n keys >= 90: ' + keys.length);
langs.forEach(l => {
  const ks = Object.keys(window.I18N[l]);
  ok(ks.length === keys.length, l + ' key count parity ' + ks.length);
  keys.forEach(k => ok(typeof window.I18N[l][k] === 'string' && window.I18N[l][k].length > 0, l + ' has ' + k));
});

const S = window.SCENARIOS;
ok(S.length >= 21, 'at least 21 scenarios: ' + S.length);
const ids = new Set();
const cats = new Set();
S.forEach(sc => {
  ok(!ids.has(sc.id), 'unique id ' + sc.id); ids.add(sc.id); cats.add(sc.cat);
  ok(!!window.I18N['zh-Hant'][sc.cat], 'cat label ' + sc.cat);
  ok(!!window.I18N['zh-Hant'][sc.channel], 'channel label ' + sc.channel);
  ok(sc.level >= 1 && sc.level <= 3, 'level ' + sc.id);
  langs.forEach(l => {
    const x = sc.t[l];
    ok(!!x, sc.id + ' ' + l + ' exists');
    if (!x) return;
    ['title', 'from', 'msg', 'safe'].forEach(f => ok(typeof x[f] === 'string' && x[f].length > 3, sc.id + ' ' + l + ' ' + f));
    ok(Array.isArray(x.flags) && x.flags.length === 3, sc.id + ' ' + l + ' 3 flags');
    ok(Array.isArray(x.steps) && x.steps.length === 2, sc.id + ' ' + l + ' 2 steps');
    x.steps.forEach((st, i) => {
      ok(st.opts.length === 3, sc.id + ' ' + l + ' step' + i + ' 3 opts');
      ok(st.ans >= 0 && st.ans <= 2, sc.id + ' ' + l + ' step' + i + ' ans range');
      ok(st.why.length > 20, sc.id + ' ' + l + ' step' + i + ' why');
      ok(new Set(st.opts).size === 3, sc.id + ' ' + l + ' step' + i + ' opts distinct');
    });
  });
  // safest answer index must match across languages
  const ans = langs.map(l => sc.t[l].steps.map(s => s.ans).join(','));
  ok(ans[0] === ans[1] && ans[1] === ans[2], sc.id + ' ans parity across langs');
});
ok(cats.size >= 8, 'at least 8 categories: ' + cats.size);
['catFamily','catBank','catGov','catInvest','catShop','catAI','catDelivery','catPrize'].forEach(c =>
  ok(cats.has(c), 'covers category ' + c));

// No ads / tracking / external calls in app code (official help link allowed)
const code = ['index.html','assets/app.js','assets/app.css','assets/i18n.js','assets/scenarios.js','sw.js']
  .map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
['adsense','googletagmanager','google-analytics','doubleclick','facebook.net','hotjar','mixpanel','segment.io']
  .forEach(s => ok(!code.toLowerCase().includes(s), 'no tracker ' + s));
const urls = code.match(/https?:\/\/[^\s"'<>]+/g) || [];
urls.forEach(u => ok(u.startsWith('https://cyberdefender.hk/'), 'only official external URL: ' + u));
ok(!/api[_-]?key/i.test(code), 'no API key handling');
ok(code.includes('18222') && code.includes('999'), 'official helplines present');

// Version consistency
const version = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8'));
ok(version.version === '1.1.0', 'version.json 1.1.0');
ok(fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8').includes('VERSION="' + version.version + '"'), 'app VERSION matches');
ok(fs.readFileSync(path.join(root, 'sw.js'), 'utf8').includes('v' + version.version), 'sw cache version matches');

// v1.1.0: new scenarios + family agreement card (code word never stored, copy only)
['precise-order-scam','data-breach-second-wave','fake-fps-protection'].forEach(id =>
  ok(ids.has(id), 'new scenario ' + id));
langs.forEach(l => {
  ok(window.I18N[l].familyMsg.includes('18222'), l + ' familyMsg has 18222');
  ok(window.I18N[l].familyCardLead.length > 20, l + ' familyCardLead');
});
ok(code.includes('copyFamily') && code.includes('familyCard'), 'family card wired');
ok(!/codeWord\s*[:=]/.test(code), 'code word itself is never stored');
ok(!code.includes('wa.me') && !code.includes('api.whatsapp'), 'no auto-send channel');

// Required files
['index.html','manifest.webmanifest','sw.js','version.json','LICENSE','README.md',
 'assets/icon.svg','assets/icon-32.png','assets/icon-64.png','assets/icon-180.png',
 'assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png',
 'docs/product-comparison.md'].forEach(f => ok(fs.existsSync(path.join(root, f)), 'exists ' + f));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
ok(manifest.icons.length >= 3, 'manifest icons');
ok(fs.readFileSync(path.join(root, 'LICENSE'), 'utf8').includes('MIT License'), 'MIT license');

console.log(`\nNode tests: ${pass} passed, ${fail} failed. i18n keys per lang: ${keys.length}, scenarios: ${S.length}, categories: ${cats.size}`);
process.exit(fail ? 1 : 0);
