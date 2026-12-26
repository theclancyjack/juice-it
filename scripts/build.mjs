// i18n/*.mjs is the single source for every README, SKILL file and the demo strings.   node scripts/build.mjs
import {writeFileSync as w,mkdirSync} from 'node:fs';
const LANGS=['en','zh-TW','es','pt-BR','th','vi','ja','ko'];
const L=Object.fromEntries(await Promise.all(LANGS.map(async k=>[k,(await import(`../i18n/${k}.mjs`)).default])));
const REPO='theclancyjack/juice-it',DEMO='https://theclancyjack.github.io/juice-it/';
const root=new URL('../',import.meta.url),out=(p,s)=>w(new URL(p,root),s);
mkdirSync(new URL('translations/',root),{recursive:true});
const V={color:'1 / role',entrance:'0.7s, back out, delay 0–0.5s',follow:'rate 0.1',stretch:'1.3 × 0.8, clamp 0.85–1.35',wobble:'spring k 0.25, c 0.1',flash:'0.1–0.35s',chain:'scale 1.2, 0.05s in, 0.6s elastic out',elasticwall:'spring k 0.25, c 0.15',sound:'pentatonic, max 12 notes',particles:'5 / hit, 0.3–0.6s; confetti 20',exit:'2s, gravity 0.4 / frame²',trail:'30 frames',shake:'velocity × 0.5, spring k 0.1, c 0.1',eyes:'blink 0.1s every 2–3s',hitstop:'0.05s; big hit 0.1s'};
const CODE=`const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease={
  quad:t=>1-(1-t)**2,
  back:t=>1+2.70158*(t-1)**3+1.70158*(t-1)**2,
  elastic:t=>t<=0?0:t>=1?1:2**(-10*t)*Math.sin((t-.075)*2*Math.PI/.3)+1
};
const prog=(age,delay,dur)=>clamp((age-delay)/dur,0,1);           // ease.back(prog(t, delay, .7))
const follow=(x,target,rate,f)=>target+(x-target)*(1-rate)**f;
const spring=(s,k,c,f)=>{s.v+=(-k*s.x-c*s.v)*f;s.x+=s.v*f};       // s={x:0,v:0}; on impact: s.v+=power
const jelly=age=>age<0?0:age<.05?.2*age/.05:.2*(1-ease.elastic(clamp((age-.05)/.6,0,1))); // scale=1+jelly(age)
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; // seeded random
// CSS overshoot: cubic-bezier(.34,1.56,.64,1)`;
const skill=(l,desc)=>`---
name: juice-it
description: ${JSON.stringify(desc)}
---

# Juice it

${l.lead}

## ${l.s.steps}

${l.s.st.map((x,i)=>`${i+1}. ${x}`).join('\n')}

## ${l.s.menu}

${l.s.note}

| ${l.cols.join(' | ')} |
| --- | --- | --- |
${Object.keys(V).map(k=>`| ${l.t[k][0]} | ${l.t[k][1]} | ${V[k]} |`).join('\n')}

## ${l.s.ctx}

${l.s.cx.join('\n\n')}

## ${l.s.help}

${l.s.helpNote}

\`\`\`js
${CODE}
\`\`\`

## ${l.s.floor}

${l.s.fl.map(x=>'- '+x).join('\n')}

${l.s.end}
`;
const readmeName=k=>k==='en'?'README.md':`README.${k}.md`;
const skillPath=k=>k==='en'?'skills/juice-it/SKILL.md':`translations/SKILL.${k}.md`;
const readme=(k,l)=>{const r=l.r,T=Object.keys(V);let rows='';
  for(let i=0;i<T.length;i+=2)rows+='<tr>\n'+[T[i],T[i+1]].map(t=>t?`<td width="50%" valign="top"><img src="media/${t}.gif" alt="${l.t[t][0]}" width="100%"><br><b>${l.t[t][0]}</b><br>${l.t[t][1]}</td>\n`:'<td width="50%"></td>\n').join('')+'</tr>\n';
  return `# juice-it

**${l.tag}**

${LANGS.map(x=>x===k?`**${L[x].name}**`:`[${L[x].name}](${readmeName(x)})`).join(' · ')}

![juice-it](media/hero.gif)

${l.intro}

**[${r.demo}](${DEMO}?lang=${k})**<br>${r.demoText}

## ${r.why}

${r.whyText}

## ${r.insp}

${r.inspText}

## ${r.install}

\`\`\`bash
npx skills add ${REPO}
\`\`\`

Claude Code:

\`\`\`bash
claude plugin marketplace add ${REPO}
claude plugin install juice-it@juice-it
\`\`\`

${r.manual}

## ${r.use}

${r.say.map(x=>'> '+x).join('\n>\n')}

## ${r.tech}

<table>
${rows}</table>

**[${r.read}](${skillPath(k)})**

| ${l.d.web} | ${l.d.anim} |
| --- | --- |
| ![${l.d.web}](media/web.gif) | ![${l.d.anim}](media/animation.gif) |

## ${r.credit}

${r.creditText}

${r.fix}

## ${r.license}

[MIT](LICENSE) · [NOTICE](NOTICE)
`};
for(const k of LANGS){out(readmeName(k),readme(k,L[k]));out(skillPath(k),skill(L[k],k==='en'?L.en.desc+' 手感 打擊感 pulir polimento ความมันมือ đã tay 手触り 손맛':L[k].desc))}
out('docs/i18n.js','window.I18N='+JSON.stringify(Object.fromEntries(LANGS.map(k=>[k,{name:L[k].name,t:Object.fromEntries(Object.entries(L[k].t).map(([a,b])=>[a,b[0]])),d:L[k].d}])))+';\n');
for(const k of LANGS)for(const p of ['r','s','d','t'])for(const q in L.en[p])if(!L[k][p][q]||(Array.isArray(L.en[p][q])&&L[k][p][q].length!==L.en[p][q].length))throw Error(`${k}.${p}.${q}`);
console.log('built',LANGS.length,'languages');
