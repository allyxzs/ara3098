import {readFileSync, existsSync} from 'fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const assert=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
assert(html.includes('width=device-width'),'viewport');
assert(html.includes('data-tool='),'tool hook');
assert(html.includes('localStorage'),'localStorage');
for(const l of ['"en"','"pt"','"es"']) assert(html.includes(l),'lang '+l);
assert(!/Lia/.test(html),'no Lia');
assert(!/fetch\(|XMLHttpRequest|WebSocket/.test(html),'no network');
for(const f of ['README.md','README.pt-BR.md','README.es.md','CHANGELOG.md','LICENSE','docs/banner.svg']) assert(existsSync(new URL('../'+f,import.meta.url)),f);
const m=html.match(/const D=(\{.*?\});\nconst NS/s); assert(m,'data');
const D=JSON.parse(m[1]);
assert(D.content.facts.length===6,'6 facts');
assert(D.content.quiz.length===3,'3 quiz');
assert(D.content.items.length===6,'6 items');
assert(D.content.terms.length===4,'4 terms');
for(const f of D.content.facts) for(const l of ['en','pt','es']) assert(f[l]&&f[l].length>10,'fact '+l);
for(const i of D.content.items){for(const l of ['en','pt','es'])assert(i.name[l]&&i.detail[l],'item '+l)}
for(const t of D.content.terms){for(const l of ['en','pt','es'])assert(t.term[l]&&t.def[l],'term '+l)}
for(const q of D.content.quiz){assert(q.options.length===3&&q.answer>=0&&q.answer<3,'quiz shape');for(const l of ['en','pt','es'])assert(q.q[l],'quiz '+l)}
console.log('OK ara'+D.num);
