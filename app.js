import { cases, homeEditorial, previews, reviewNotes, systemNotes, toolLabels } from './editorial.js?v=review-20261220';
const main = document.querySelector('main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = s => esc(s).replace(/\n/g,'<br>');
const url = value => { try {const u=new URL(value,location.origin);return ['https:','http:','mailto:'].includes(u.protocol)?u.href:'#';}catch{return '#';} };
let content;
try { const r=await fetch('/content.json?v=review-20261220');if(!r.ok)throw new Error();content=await r.json();const order=['renraku','sstuido','cosmo','mini-arcade'];content.projects=content.projects.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));render(); }
catch {main.innerHTML='<div class="container error"><h1>読み込みできませんでした</h1><p>ページを再読み込みしてください。</p><button onclick="location.reload()">再読み込み</button></div>';}

function card(p) {
 const e=cases[p.id];
 return `<a class="project-card ${p.id==='renraku'?'phone-card':''}" href="/?project=${esc(p.id)}">
 <div class="card-art" style="--card-bg:${esc(p.color)}"><img src="/${esc(p.cover)}" alt="${esc(p.title)}のUI画面" loading="lazy" decoding="async" width="1440" height="1080">${p.id==='renraku'?'<img class="second-phone" src="/assets/renraku-1.png" alt="連絡帳の送信確認画面" loading="lazy" decoding="async">':''}<span class="card-arrow" aria-hidden="true">↗</span></div>
 <p class="eyebrow">${esc(e.category)}</p><h3>${esc(p.title)}</h3><p>${esc(e.focus)}</p><small>担当｜${esc(e.role)}</small><span class="card-link">ケーススタディを見る →</span></a>`;
}

function home(){const s=content.site;return `<section class="hero" id="top"><div class="container hero-grid"><div><p class="eyebrow"><i></i> SHIRLEY TIN — UI / UX DESIGNER</p><h1>${text(homeEditorial.headline)}</h1><p class="hero-intro">${text(homeEditorial.intro)}</p><a class="pill" href="#works">制作実績を見る <span>↘</span></a></div><div class="hero-visual" aria-hidden="true"><div class="orbit"></div><img class="hero-desktop" src="/assets/126-182.png" alt="" fetchpriority="high"><img class="hero-phone" src="/assets/renraku-0.png" alt=""></div></div></section><section class="container works" id="works"><div class="section-heading"><div><h2>制作実績</h2></div></div><div class="project-grid portfolio-grid">${content.projects.map(card).join('')}</div></section><section class="about" id="about"><div class="container about-grid"><div><h2>自己紹介</h2><div class="asterisk" aria-hidden="true">✳</div></div><div><h3>${text(s.aboutTitle)}</h3><p>${text(s.about)}</p><p class="about-work-links"><a class="text-link" href="/?project=renraku">モバイルUI</a> · <a class="text-link" href="/?project=sstuido">業務UI</a> · <a class="text-link" href="/?project=mini-arcade">機器の量産UI</a></p><ul class="skills">${homeEditorial.skills.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${s.resume?`<a class="text-link" href="${esc(url(s.resume))}">履歴書 ↗</a>`:''}${s.careerHistory?`<a class="text-link" href="${esc(url(s.careerHistory))}">職務経歴書 ↗</a>`:''}</div></div></section><section class="container contact contact-compact" id="contact" data-clarity-mask="true"><h2>お問い合わせ</h2><div class="contact-grid"><div><p>採用・面談のご相談は、メールにてお気軽にご連絡ください。</p>${s.email?`<a class="contact-email" href="mailto:${esc(s.email)}">${esc(s.email)}</a><div class="contact-actions"><a class="pill dark" href="mailto:${esc(s.email)}?subject=${encodeURIComponent("ポートフォリオを拝見してのお問い合わせ")}">メールを作成する ↗</a><button class="pill" type="button" id="copy-email">コピー</button></div><p class="note">メールアプリが開かない場合は、アドレスをコピーしてご利用ください。</p><p class="note contact-status" id="contact-status" role="status" aria-live="polite"></p>`:'<p class="note">連絡先は公開に向けて準備中です。</p>'}</div></div></section>`;}

function screenCaptions(captions){
 return `<div class="screen-captions" style="--screen-count:${captions.length}">${captions.map(caption=>`<strong>${esc(caption)}</strong>`).join('')}</div>`;
}
function imageButton(b){
 const label=esc(b.alt);
 const img=`<img src="/${esc(b.src)}" alt="${label}" width="${Math.round(b.w)}" height="${Math.round(b.h)}" loading="lazy">`;
 const annotated=b.screenCaptions?.length;
 const content=annotated?`<div class="screen-caption-image">${img}${screenCaptions(b.screenCaptions)}</div>`:img;
 return `<button class="image-trigger" data-image="/${esc(b.src)}" data-caption="${label}" ${annotated?`data-screen-captions="${esc(JSON.stringify(b.screenCaptions))}"`:''} aria-label="${label}を拡大">${content}<span>拡大して見る ↗</span></button>`;
}
function figure(b, caption=false, position){
 const presentation=b.presentation==='large-original'?'figure-original':b.presentation==='category-original'?'figure-original figure-category':'';
 const width=Math.min(b.displayMaxWidth||1000,1000,b.presentation==='large-original'?1000:Math.round(1050*b.w/b.h));
 const full=`<figure class="${presentation}" style="max-width:${width}px">${caption&&position==='top'?`<figcaption>${esc(b.alt)}</figcaption>`:''}${imageButton(b)}${caption&&position!=='top'?`<figcaption>${esc(b.alt)}</figcaption>`:''}</figure>`;
 if(!b.focus)return full;
 const [x,y,right,bottom]=b.focus.crop;
 const w=right-x, h=bottom-y;
 const ratio=(b.w*w)/(b.h*h);
 return `<div class="figure-focus">${full}<figure><figcaption>拡大｜${esc(b.focus.label)}</figcaption><button class="focus-window" style="--crop-ratio:${ratio};--crop-width:${100/w}%;--crop-x:${-100*x/w}%;--crop-y:${-100*y/h}%" data-image="/${esc(b.src)}" data-caption="${esc(b.alt)}" aria-label="${esc(b.alt)}の全体を開く"><img src="/${esc(b.src)}" alt="${esc(b.focus.label)}" loading="lazy"></button></figure></div>`;
}
function action({label,index,start}){
 return `<a class="pill dark" href="#prototype" data-prototype-link="${index}" ${start?'data-prototype-start="'+esc(start)+'"':''}>${esc(label)} ↘</a>`;
}
function overview(p){
 const o=p.overview;
 return `<header class="case-heading case-overview"><div><p class="eyebrow">${esc(cases[p.id].category)}</p><h1>${esc(p.title)}</h1><p class="case-summary">${esc(cases[p.id].focus)}</p>${o.decision?`<p class="case-decision">${text(o.decision)}</p>`:''}<dl class="case-facts"><div><dt>担当</dt><dd>${esc(o.scope)}</dd></div><div><dt>使用ツール</dt><dd>${esc(toolLabels[p.id])}</dd></div><div><dt>制作・検証状況</dt><dd>${esc(o.status)}</dd></div></dl>${action(o.action)}</div><div class="case-main-visual">${o.evidence?.length?`<div class="case-image-pair case-image-pair-captioned case-evidence">${o.evidence.map(item=>figure(item,true,'top')).join('')}</div>`:figure(o.image)}</div></header>`;
}

function block(b){
 if(b.type==='design-system-gallery'&&b.layout==='wide')return '<div class="design-system-gallery design-system-wide">'+b.groups.map((group,i)=>'<section class="design-system-group"><div class="design-system-group-heading"><span>'+String(i+1).padStart(2,'0')+'</span><div><h3>'+esc(group.title)+'</h3><p>'+esc(group.description)+'</p></div></div><div class="design-system-grid">'+group.items.map(item=>'<figure class="design-system-card">'+imageButton(item)+'<figcaption><strong>'+esc(item.title)+'</strong><span>'+esc(item.description)+'</span></figcaption></figure>').join('')+'</div></section>').join('')+'</div>';
 if(b.type==='design-system-gallery')return `<div class="design-system-gallery">${b.groups.map((group,i)=>`<section class="design-system-group"><div class="design-system-group-heading"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${esc(group.title)}</h3><p>${esc(group.description)}</p></div></div><div class="design-system-grid ${group.items.length===1?'single':''}">${group.items.map(item=>`<figure class="design-system-card"><img src="/${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy" width="1200" height="${Math.round(1200*item.h/item.w)}"><figcaption><strong>${esc(item.title)}</strong><span>${esc(item.description)}</span></figcaption></figure>`).join('')}</div></section>`).join('')}</div>`;
 if(b.type==='link')return `<a class="text-link" href="${esc(url(b.href))}" target="_blank" rel="noopener noreferrer">${esc(b.label)} ↗</a>`;
 if(b.type==='menu-flow')return `<div class="menu-flow">${b.items.map(item=>`<div><h3>${esc(item.name)}</h3><ol>${item.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>${item.detail?`<p>${esc(item.detail)}</p>`:''}</div>`).join('')}</div>`;
 if(b.type==='report-comparison')return `<div class="report-comparison" data-report-comparison><div class="report-actions"><button type="button" class="pill dark" data-report-toggle aria-controls="report-before report-after">最新の記録を反映</button><p role="status" class="report-status">反映前 · 今週の完了 5件</p></div><div id="report-before">${figure(b.items[0],true)}</div><div id="report-after" hidden>${figure(b.items[1],true)}</div></div>`;
 if(b.type==='confirmation-states')return `<div class="confirmation-states" aria-label="保育士向けの確認ボタンの表示例"><div><small>操作前</small><strong>確認する</strong></div><div><small>操作後</small><strong>✓ 確認済み</strong></div></div>`;
 if(!b.text?.trim()&&!['image','image-pair','object-model'].includes(b.type))return '';
 if(b.type==='image')return figure(b);
 if(b.type==='image-pair')return `<div class="case-image-pair ${b.captionPosition==='top'?'case-image-pair-captioned':''}">${b.items.map(item=>figure(item,true,b.captionPosition)).join('')}</div>`;
 if(b.type==='object-model')return `<div class="object-model"><p class="eyebrow">子どもを起点にした情報設計（OOUI）</p><ol>${b.items.map(item=>`<li><strong>${esc(item.name)}</strong><span>${esc(item.detail)}</span></li>`).join('')}</ol></div>`;
 if(/← 制作実績/.test(b.text))return '';
 if(Number.isInteger(b.prototypeIndex))return `<a class="text-link" href="#prototype" data-prototype-link="${b.prototypeIndex}" ${b.prototypeStart?'data-prototype-start="'+esc(b.prototypeStart)+'"':''}>${esc(b.text.replace(' ↗',' →'))}</a>`;
 if(b.size>=26)return `<h2>${text(b.text)}</h2>`;
 if(b.size>=20)return `<h3>${text(b.text)}</h3>`;
 if(b.size<=12&&b.text.length<80&&/^[A-Z0-9]|^自主制作/.test(b.text))return `<p class="eyebrow">${text(b.text)}</p>`;
 return `<p class="${b.size<=14?'note':''}">${text(b.text)}</p>`;
}
function prototype(p){if(!p.prototypes?.length)return '';return `<section class="prototype-section" id="prototype"><div class="section-heading"><div><p class="eyebrow">INTERACTIVE PROTOTYPE</p><h2>操作デモ</h2></div><p>試したい操作を選んでください。</p></div>${p.id==='sstuido'?'<p class="note desktop-demo-note">このデモはPC向けの画面です。細かな操作はパソコンでの閲覧をおすすめします。</p>':''}<div class="prototype-shell prototype-${p.id}"><div class="prototype-toolbar"><div class="prototype-tabs" role="tablist" aria-label="プロトタイプを選択">${p.prototypes.map((t,i)=>`<button role="tab" id="proto-tab-${i}" aria-controls="prototype-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-proto="${i}">${esc(t.label)}</button>`).join('')}</div><div class="prototype-actions"><button id="reload-proto" aria-label="最初からやり直す">↻ リセット</button><button id="fullscreen-proto">⛶ 全画面</button><a id="external-proto" target="_blank" rel="noopener noreferrer">別タブ ↗</a></div></div><p id="proto-description" class="proto-description"></p><div id="prototype-panel" role="tabpanel" aria-labelledby="proto-tab-0"><iframe id="prototype-frame" title="${esc(p.title)} インタラクティブプロトタイプ" allow="fullscreen" allowfullscreen></iframe></div></div><p class="note">このサイト内で動く操作デモです。「別タブ」で大きく開けます。入力・保存・通知・機器の動作はサンプルによるシミュレーションです。</p></section>`;}
function sectionId(id){return 'section-'+id.replace(':','-');}
function caseSection(s,p,first=false){
 const anchors=(s.aliases||[]).map(id=>`<span id="${esc(sectionId(id))}" aria-hidden="true"></span>`).join('');
 const body=sectionBlocks(s,p)+(s.children||[]).map(child=>caseSection(child,p)).join('');
 const content=s.collapsed?`<details class="case-extra"><summary>${esc(s.title)}<span>詳しく見る</span></summary><div>${body}</div></details>`:body;
 return `<section class="case-section ${first?'intro-section':''}" id="${esc(sectionId(s.id))}">${anchors}${content}</section>`;
}
function revealSection(id){
 const target=document.getElementById(id);
 if(!target)return;
 const ownDetails=target.closest('section')?.querySelector(':scope > details');
 if(ownDetails?.tagName==='DETAILS')ownDetails.open=true;
 for(let parent=target.parentElement;parent;parent=parent.parentElement){
  if(parent.tagName==='DETAILS')parent.open=true;
 }
 target.scrollIntoView();
}
function sectionLink(id,label) {
 return `<a class="text-link" data-section-jump href="#${esc(sectionId(id))}">${esc(label)} ↗</a>`;
}
function previewLink(id) {
 const [src,label]=previews[id];
 return `<a class="decision-preview" data-section-jump href="#${esc(sectionId(id))}"><img src="/${esc(src)}" alt="" loading="lazy" decoding="async"><span>${esc(label)} ↗</span></a>`;
}
function reviewNote(p) {
 const note=reviewNotes[p.id];
 if(!note)return '';
 return `<details class="review-note"><summary>${esc(note.title)}・仕様メモ</summary>
 <div><dl>${note.rows.map(([title,body])=>`<div><dt>${esc(title)}</dt><dd>${esc(body)}</dd></div>`).join('')}</dl>
 <p>${esc(note.note)}</p><p>${esc(note.spec)}</p>${sectionLink(note.section,'関連する設計資料を見る')}</div></details>`;
}


function systemNote(p) {
 const note=systemNotes[p.id];
 if(!note)return '';
 return `<details class="review-note"><summary>デザインシステム・仕様の確認</summary><div><p>${esc(note.text)}</p>
 ${note.matrix?`<div class="case-table"><table><caption>画面上の役割と表示範囲</caption><thead><tr><th>役割</th><th>操作</th><th>表示対象</th></tr></thead><tbody>${note.matrix.map(row=>`<tr>${row.map(cell=>`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>画面上の整理です。システムの権限制御は未実装です。</p>`:''}
 ${sectionLink(note.section,'掲載資料を見る')}</div></details>`;
}
function decisionGuide(p) {
 const e=cases[p.id];
 if(!e)return '';
 return `<section class="decision-guide" id="design-decisions" aria-labelledby="decision-title">
 <div class="guide-heading"><p class="eyebrow">DESIGN DECISIONS</p><h2 id="decision-title">設計判断の要点</h2><p>判断の背景と、対応する画面・説明を順に確認できます。</p></div>
 <ol class="decision-list">${e.decisions.map((d,i)=>`<li><span class="decision-number">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(d.title)}</h3><dl><div><dt>課題</dt><dd>${esc(d.problem)}</dd></div><div><dt>設計判断</dt><dd>${esc(d.choice)}</dd></div><div><dt>取捨・確認</dt><dd>${esc(d.tradeoff)}</dd></div></dl>${previews[d.section]?previewLink(d.section):''}${sectionLink(d.section,'画面と設計の詳細を見る')}</div></li>`).join('')}</ol>
 <div class="guide-flows"><p class="eyebrow">FLOW / 既存資料の整理</p>${e.flows.map(f=>`<div class="guide-flow"><h3>${esc(f.label)}</h3><ol>${f.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`).join('')}</div>
 ${systemNote(p)}${reviewNote(p)}<nav class="guide-nav" aria-label="ケーススタディの関連箇所">${sectionLink(e.validation,p.id==='mini-arcade'?'量産・発売の担当を見る':'検証・今後の課題を見る')}${e.prototype?'<a class="text-link" href="#prototype">操作デモへ ↗</a>':''}<a class="text-link" href="#case-contents">全章・デザインシステムへ ↓</a></nav>
 </section>`;
}


function orderedSections(p) {
 const sections=p.sections.map(s=>({...s,children:s.children?[...s.children]:undefined}));
 if(p.id==='renraku'){
  const appendix=sections.find(s=>s.id==='renraku-appendix');
  const morning=appendix?.children?.find(s=>s.id==='3247:6735');
  if(morning){
   appendix.children=appendix.children.filter(s=>s.id!==morning.id);
   sections.splice(sections.findIndex(s=>s.id==='2837:1140')+1,0,{...morning,collapsed:false});
  }
 }
 if(p.id==='sstuido'){
  const index=sections.findIndex(s=>s.id==='146:162');
  if(index!==-1){
   const [dashboard]=sections.splice(index,1);
   sections.splice(sections.findIndex(s=>s.id==='sstudio-handoff')+1,0,{...dashboard,collapsed:false});
  }
 }
 return sections;
}
function detail(p){const sections=orderedSections(p);return `<div class="container case-page" id="top"><div class="case-topline"><a href="/#works">← 制作実績</a><span>${esc(p.title)} / CASE STUDY</span></div>${overview(p)}${decisionGuide(p)}<details class="contents" id="case-contents"><summary>目次 <span>${sections.length} SECTIONS ${p.prototypes?.length?'＋ PROTOTYPE':''}</span></summary><ol>${sections.map(s=>`<li><a href="#section-${s.id.replace(':','-')}">${esc(s.title)}</a></li>`).join('')}${p.prototypes?.length&&!sections.some(s=>s.prototypeAfter)?'<li><a href="#prototype">インタラクティブプロトタイプ</a></li>':''}</ol></details>${sections.map((s,i)=>caseSection(s,p,i===0)+(s.prototypeAfter?prototype(p):'')).join('')}${sections.some(s=>s.prototypeAfter)?'':prototype(p)}<div class="case-end"><a class="pill dark" href="/#works">すべての制作実績へ ←</a><p>次のプロジェクト</p><div class="next-projects">${content.projects.filter(x=>x.id!==p.id&&!x.external).map(x=>`<a href="/?project=${x.id}">${esc(x.title)} ↗</a>`).join('')}</div></div></div>`;}
function render(){const id=new URLSearchParams(location.search).get('project');const p=content.projects.find(p=>p.id===id&&p.sections);main.innerHTML=id&&!p?'<section class="container error"><h1>ページが見つかりません</h1><a href="/">制作実績へ戻る</a></section>':p?detail(p):home();document.title=p?`${p.title} — Shirley Tin`:'Shirley Tin — Design Portfolio';if(p?.prototypes?.length)wirePrototype(p);wireImages();wireContact();wireReportComparison();document.querySelectorAll('.contents a[href^="#section-"], [data-section-jump]').forEach(a=>a.addEventListener('click',()=>{revealSection(a.hash.slice(1));}));if(location.hash)setTimeout(()=>revealSection(decodeURIComponent(location.hash.slice(1))),50);}
function wirePrototype(p){const frame=document.querySelector('#prototype-frame');const tabs=[...document.querySelectorAll('[data-proto]')];let active=0,startOverride='';
 const select=(i,start='')=>{active=i;startOverride=start;const t=p.prototypes[i];const target=new URL(t.url,location.origin);if(start)target.searchParams.set('start',start);frame.src=target.href;frame.title=`${p.title} — ${t.label} プロトタイプ`;document.querySelector('#external-proto').href=target.href;document.querySelector('#proto-description').textContent=`${t.label} / ${t.description}`;document.querySelector('#prototype-panel').setAttribute('aria-labelledby',`proto-tab-${i}`);tabs.forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1;});};
 document.querySelectorAll('[data-prototype-link]').forEach(link=>link.addEventListener('click',()=>select(Number(link.dataset.prototypeLink),link.dataset.prototypeStart||'')));
 tabs.forEach((b,i)=>{b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();let n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;select(n);tabs[n].focus();}});});
 document.querySelector('#reload-proto').onclick=()=>select(active,startOverride);
 document.querySelector('#fullscreen-proto').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.querySelector('.prototype-shell').requestFullscreen();}catch{window.open(frame.src||p.prototypes[active].url,'_blank','noopener');}};
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){if(!frame.getAttribute('src'))select(active,startOverride);observer.disconnect();}},{rootMargin:'300px'});observer.observe(frame);
 document.querySelector('#external-proto').href=p.prototypes[0].url;document.querySelector('#proto-description').textContent=`${p.prototypes[0].label} / ${p.prototypes[0].description}`;
}
function sectionBlocks(s,p){
 const tableIds=['151:179','151:180','151:181','151:183','151:184','151:185','151:187','151:188','151:189','151:191','151:192','151:193'];
 if(s.id!=='126:251')return s.blocks.map(block).join('');
 const cells=tableIds.map(id=>s.blocks.find(b=>b.id===id));
 const table=`<div class="case-table"><table><thead><tr>${cells.slice(0,3).map(b=>`<th scope="col">${esc(b.text)}</th>`).join('')}</tr></thead><tbody>${[3,6,9].map(i=>`<tr>${cells.slice(i,i+3).map(b=>`<td>${esc(b.text)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 return s.blocks.map(b=>b.id===tableIds[0]?table:tableIds.includes(b.id)?'':block(b)).join('');
}
function wireImages(){const dialog=document.querySelector('#lightbox'),img=document.querySelector('#large-image'),zoom=document.querySelector('#zoom-image');const annotated=document.querySelector('#lightbox-screen');document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{img.src=b.dataset.image;img.alt=b.dataset.caption;annotated.classList.toggle('screen-caption-image',Boolean(b.dataset.screenCaptions));annotated.querySelector('.screen-captions')?.remove();if(b.dataset.screenCaptions)annotated.insertAdjacentHTML('beforeend',screenCaptions(JSON.parse(b.dataset.screenCaptions)));document.querySelector('#image-caption').textContent=b.dataset.caption;dialog.classList.remove('actual-size');zoom.textContent='実寸で見る';dialog.showModal();dialog.querySelector('.lightbox-body').scrollTo(0,0);document.body.classList.add('modal-open');});zoom.onclick=()=>{dialog.classList.toggle('actual-size');zoom.textContent=dialog.classList.contains('actual-size')?'全体を見る':'実寸で見る';};document.querySelector('#close-image').onclick=()=>dialog.close();dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});}
document.querySelector('#back-top').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});};

function wireReportComparison(){
 const comparison=document.querySelector('[data-report-comparison]');
 if(!comparison)return;
 const button=comparison.querySelector('[data-report-toggle]');
 const status=comparison.querySelector('[role="status"]');
 const before=comparison.querySelector('#report-before');
 const after=comparison.querySelector('#report-after');
 button.addEventListener('click',()=>{
  const showAfter=after.hidden;
  before.hidden=showAfter;
  after.hidden=!showAfter;
  button.textContent=showAfter?'反映前に戻す':'最新の記録を反映';
  status.textContent=showAfter?'反映後 · 今週の完了 6件':'反映前 · 今週の完了 5件';
 });
}

function wireContact(){const button=document.querySelector('#copy-email');if(!button)return;button.onclick=async()=>{const status=document.querySelector('#contact-status');try{await navigator.clipboard.writeText(content.site.email);status.textContent='メールアドレスをコピーしました。';}catch{status.textContent='コピーできませんでした。上のメールアドレスを選択してコピーしてください。';const range=document.createRange();range.selectNodeContents(document.querySelector('.contact-email'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}};}

function repairRenrakuCaseArrow(){
 for(const img of document.querySelectorAll('.image-trigger img, #large-image')){
  if(img.dataset.arrowRepair)continue;
  img.dataset.arrowRepair='true';
  const host=img.parentElement;host.style.position='relative';
  const patch=document.createElement('i');patch.setAttribute('aria-hidden','true');
  patch.style.cssText='position:absolute;display:none;background:#fff;pointer-events:none;z-index:1';
  host.appendChild(patch);
  const update=()=>{
   if(!img.getAttribute('src')?.endsWith('/assets/renraku-case-2837-1237-full.png')||!img.complete||!img.naturalWidth||!img.clientWidth){patch.style.display='none';return;}
   const x=img.clientWidth/1840,y=img.clientHeight/1008;
   Object.assign(patch.style,{display:'block',left:(img.offsetLeft+408*x)+'px',top:(img.offsetTop+438*y)+'px',width:12*x+'px',height:13*y+'px'});
  };
  img.addEventListener('load',update);new ResizeObserver(update).observe(img);
  new MutationObserver(update).observe(img,{attributes:true,attributeFilter:['src']});update();
 }
}
new MutationObserver(repairRenrakuCaseArrow).observe(main,{childList:true,subtree:true});
repairRenrakuCaseArrow();

