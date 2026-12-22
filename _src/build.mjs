// Builds the site. From the repository root:  cd _src && npm install && npm run build
// To add an article, put a .md file in _src/posts with the same header lines as the others. Maths: $...$ and $$...$$
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
import katex from 'katex';import {Marked} from 'marked';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'..');
const SITE='https://spydrogen.github.io',NAME='Pranav Girish Karthik';
// A new address each time a file changes, so browsers never show an old copy
const v=f=>f+'?v='+crypto.createHash('md5').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const M=['January','February','March','April','May','June','July','August','September','October','November','December'];
const when=d=>{const[y,m]=d.split('-');return`${M[m-1]} ${y}`};
const md=new Marked({renderer:{paragraph({tokens}){if(tokens.length===1&&tokens[0].type==='image')return this.parser.parseInline(tokens);return`<p>${this.parser.parseInline(tokens)}</p>\n`},
 image({href,title,text}){const[cap,credit,size]=(title||'').split('|'),[w,h]=(size||'').split('x');const c=md.parseInline(credit||'');
  if(href.startsWith('figures/'))return`<figure>${fs.readFileSync(path.join(here,href),'utf8').trim().replace('{{alt}}',esc(text))}<figcaption>${cap?`<span>${cap}</span>`:''}<span>${c}</span></figcaption></figure>\n`;
  return`<figure><img src="${href}" alt="${esc(text)}"${w?` width="${w}" height="${h}"`:''} loading="lazy"><figcaption>${cap?`<span>${cap}</span>`:''}<span>${c}</span></figcaption></figure>\n`}}});
function render(src){const math=[];const hold=h=>`@@M${math.push(h)-1}@@`;
 src=src.replace(/\$\$([\s\S]+?)\$\$/g,(_,x)=>hold(`<div class="eq" tabindex="0">${katex.renderToString(x,{displayMode:true})}</div>`)).replace(/\$([^$\n]+?)\$/g,(_,x)=>hold(katex.renderToString(x)));
 return md.parse(src).replace(/<p>@@M(\d+)@@<\/p>/g,(_,i)=>math[i]).replace(/@@M(\d+)@@/g,(_,i)=>math[i]).replace(/(?<=[\s>])(X-43)(?=[\s,.<])(?![^<]*>)/g,'<span class="nb">$1</span>')}
const posts=fs.readdirSync(path.join(here,'posts')).filter(f=>f.endsWith('.md')).map(f=>{const[,h,b]=fs.readFileSync(path.join(here,'posts',f),'utf8').match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/);
 const p=Object.fromEntries(h.split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i),l.slice(i+1).trim()]}));
 const text=b.replace(/!\[.*/g,'').replace(/\$\$[\s\S]+?\$\$/g,'');
 p.mins=Math.max(1,Math.round(text.split(/\s+/).length/220));p.html=render(b);
 p.desc=text.split('\n').find(l=>l&&!l.startsWith('#')).replace(/[*$]/g,'').slice(0,155).replace(/\s\S*$/,'')+'…';return p}).sort((a,b)=>b.date.localeCompare(a.date));
const art=(p)=>`<div class="art" data-art="${p.art}" aria-hidden="true"><svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid ${p.art==='shock'?'slice':'meet'}"></svg><span class="read"></span></div>`;
const plus='<div class="plus" aria-hidden="true">'+'<svg viewBox="0 0 11 11"><path d="M0 5.5h11M5.5 0v11"/></svg>'.repeat(5)+'</div>';
const page=({title,desc,url,body,math,type='website'})=>`<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${url}">
<meta name="author" content="${NAME}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="${type}"><meta property="og:url" content="${SITE}${url}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<script>try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="preload" href="/assets/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${math?'<link rel="stylesheet" href="/assets/katex/katex.min.css">\n':''}<link rel="stylesheet" href="${v('/assets/style.css')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="wrap">
<header><a class="word" href="/">${NAME}</a><div class="nav">${url==='/'?'':'<a class="pill all" href="/">All articles</a>'}<div class="seg" role="group" aria-label="Theme"><button type="button" data-set="light">White</button><button type="button" data-set="dark">Dark</button></div></div></header>
${plus}
<main id="main">
${body}
</main>
<footer>${NAME}</footer>
</div>
<script src="${v('/assets/site.js')}"></script>
</body>
</html>
`;
const write=(f,s)=>{f=path.join(root,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
const meta=p=>`${p.label} · ${when(p.date)} · ${p.mins} min read`;
write('index.html',page({title:NAME,desc:'Articles by '+NAME+' on engines, flight and calculus.',url:'/',body:`<h1 class="hero">Engines, flight and calculus, <b>explained</b>.</h1>
<ul class="list">
${posts.map((p,i)=>`<li${i?'':' class="first"'}><a class="card" href="/${p.slug}/">${i?art(p):''}<div class="txt"><h2><span>${p.title}</span></h2><p class="meta">${meta(p)}</p></div>${i?'':art(p)}</a></li>`).join('\n')}
</ul>`}));
posts.forEach((p,i)=>{const nx=posts[(i+1)%posts.length];write(`${p.slug}/index.html`,page({title:`${p.title} | ${NAME}`,desc:p.desc,url:`/${p.slug}/`,type:'article',math:p.html.includes('katex'),body:`<div class="top"><h1>${p.title}</h1><p class="meta">${meta(p)}</p>${art(p)}</div>
<article class="prose">
${p.html}</article>
<a class="next" href="/${nx.slug}/"><div><p class="meta">Next article</p><strong>${nx.title}</strong></div><i></i></a>`}))});
write('404.html',page({title:'Page not found | '+NAME,desc:'Page not found.',url:'/404.html',body:'<div class="hero"><h1>Page not found.</h1></div>'}));
write('.nojekyll','');
console.log(posts.map(p=>`${p.slug}  ${meta(p)}`).join('\n'));
