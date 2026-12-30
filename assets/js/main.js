'use strict';
document.documentElement.classList.add('js');
const root = document.body.dataset.root || '';
const config = window.SITE_CONFIG || {};
const projects = window.PORTFOLIO_PROJECTS || [];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = value => {try {const u=new URL(value,location.href);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
const menu = document.querySelector('.menu-toggle');
menu.hidden = false;
menu.addEventListener('click', () => {const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('nav').classList.toggle('is-open',open);});
document.addEventListener('keydown', e => {if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
function projectImage(p, priority=false) {
 if(!p.featuredImage)return '';
 return `<img src="${root}${escapeHTML(p.featuredImage)}" ${originalSlugs.has(p.slug)?`srcset="${root}assets/images/${escapeHTML(p.slug)}-600.webp 600w, ${root}assets/images/${escapeHTML(p.slug)}-1200.webp 1200w"`:""} sizes="${priority?'(max-width: 760px) 90vw, 1100px':'(max-width: 450px) 90vw, (max-width: 1000px) 45vw, 370px'}" width="1200" height="900" alt="${escapeHTML(p.title)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}
const originalSlugs = new Set(['autoair','caster','brakepress','panelmachine','screwdriver','pillreminder','boat','restaurant']);
const projectHref = p => `${root}projects/${originalSlugs.has(p.slug)?encodeURIComponent(p.slug)+'.html':'project.html?project='+encodeURIComponent(p.slug)}`;
function card(p){return `<article class="project-card"><a href="${escapeHTML(projectHref(p))}"><div class="card-image ${p.confidential?'card-confidential':''}">${p.featuredImage?projectImage(p):`<span class="record-index">${escapeHTML(p.client)} / ${escapeHTML(p.completionDate)}</span><strong>${p.slug==='brakepress'?'Designing for the shop floor.':p.slug==='panelmachine'?'Working within constraints.':escapeHTML(p.title)}</strong><small>${p.confidential?'Confidential engineering project':escapeHTML(p.category)+' project'}</small>`}</div><div class="card-meta"><span>${escapeHTML(p.category)}</span><span>${escapeHTML(p.completionDate)}</span></div><h3>${escapeHTML(p.title)}</h3></a><p>${escapeHTML(p.shortDescription)}</p></article>`;}
const grids=[...document.querySelectorAll('[data-projects]')];
if(grids.length){
 const draw=(grid,filter='All')=>{const mode=grid.dataset.projects;const list=mode==='featured'?projects.filter(p=>['caster','brakepress','screwdriver'].includes(p.slug)):projects.filter(p=>filter!=='All'?p.category===filter:mode.toLowerCase()==='all'?true:p.category===mode);grid.innerHTML=list.map(card).join('');const count=document.getElementById('project-count');if(count&&mode.toLowerCase()==='all')count.textContent=`${list.length} projects`;};
 grids.forEach(grid=>draw(grid));
 document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));grids.forEach(grid=>draw(grid,button.dataset.filter));}));
}
const detail=document.querySelector('[data-project-detail]');
if(detail){
 const slug=detail.dataset.projectDetail || new URLSearchParams(location.search).get('project');
 const p=projects.find(p=>p.slug===slug);
 if(!p){detail.innerHTML='<section class="container page-intro"><h1>Project not found.</h1><a href="'+root+'projects.html">Return to projects</a></section>';}
 else{
 const idx=projects.indexOf(p),next=projects[(idx+1)%projects.length];
 const desc=p.shortDescription;
 document.title=`${p.title} | Marshall Manderfeld`;
 const canonical=new URL(projectHref(p),location.href).href;document.querySelector('link[rel="canonical"]').href=canonical;document.querySelector('meta[property="og:url"]').content=canonical;
 [['name','description',desc],['property','og:title',document.title],['property','og:description',desc],['name','twitter:title',document.title],['name','twitter:description',desc]].forEach(([a,key,value])=>{const m=document.querySelector(`meta[${a}="${key}"]`);if(m)m.content=value;});
 const schema=document.createElement('script');schema.type='application/ld+json';schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'CreativeWork',name:p.title,description:desc,creator:{'@type':'Person',name:'Marshall Manderfeld'}});document.head.append(schema);
 const highlights=(p.highlights||[]).map(item=>`<div><span>${escapeHTML(item.label)}</span><strong>${escapeHTML(item.value)}</strong></div>`).join('');
 detail.innerHTML=`<section class="container page-intro project-intro"><a class="back-link" href="${root}projects.html">← All projects</a><p class="eyebrow">${escapeHTML(p.category)} / Case study</p><h1>${escapeHTML(p.title)}</h1><p class="lead">${escapeHTML(desc)}</p><dl class="project-facts"><div><dt>My role</dt><dd>${escapeHTML(p.role)}</dd></div><div><dt>Organization</dt><dd>${escapeHTML(p.client)}</dd></div><div><dt>Completed</dt><dd>${escapeHTML(p.completionDate)}</dd></div><div><dt>Focus</dt><dd>${escapeHTML(p.technologies[0])}</dd></div></dl></section><div class="container">${p.featuredImage?`<div class="project-visual">${projectImage(p,true)}</div>`:''}${highlights?`<section class="project-highlights" aria-label="Project highlights">${highlights}</section>`:''}<div class="project-body"><aside><h2>Tools & methods</h2><ul>${p.technologies.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul>${p.confidential?'<p class="small">Design details are limited to respect company confidentiality.</p>':''}</aside><div class="prose">${p.fullDescription.map((s,index)=>`<section><p class="section-number" aria-hidden="true">${String(index+1).padStart(2,'0')}</p><h2>${escapeHTML(s.heading)}</h2>${s.paragraphs.map(t=>`<p>${escapeHTML(t)}</p>`).join('')}${s.items.length?`<ul>${s.items.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul>`:''}</section>`).join('')}${p.video?`<section><h2>Project demonstration</h2><video controls preload="none" aria-label="${escapeHTML(p.title)} demonstration" src="${root}${escapeHTML(p.video)}">Your browser does not support embedded video. <a href="${root}${escapeHTML(p.video)}">Download the demonstration</a>.</video></section>`:''}${(p.galleryImages||[]).map(src=>`<img loading="lazy" src="${escapeHTML(safeUrl(root+src))}" alt="${escapeHTML(p.title)} project detail">`).join('')}${p.websiteUrl&&safeUrl(p.websiteUrl)?`<a class="text-link" href="${escapeHTML(safeUrl(p.websiteUrl))}" target="_blank" rel="noopener noreferrer">Project website ↗</a>`:''}</div></div><div class="next-project"><a class="text-link" href="${root}projects.html">← All projects</a><a class="text-link" href="${escapeHTML(projectHref(next))}">Next: ${escapeHTML(next.title)} →</a></div></div>`;
 }
}
if(config.linkedinUrl&&safeUrl(config.linkedinUrl)){document.querySelectorAll('[data-linkedin]').forEach(a=>{a.href=safeUrl(config.linkedinUrl);a.hidden=false;});}
if(config.resumePdf&&safeUrl(root+config.resumePdf)){document.querySelectorAll('[data-resume]').forEach(a=>{a.href=root+config.resumePdf;a.download='Marshall-Manderfeld-Resume.pdf';a.hidden=false;});}
document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
const form=document.getElementById('contact-form');
if(form){
 const button=form.querySelector('button[type=submit]'),status=document.getElementById('form-status'),notice=document.querySelector('[data-form-availability]');
 const endpoint=config.contactEndpoint&&safeUrl(config.contactEndpoint);
 let widgetId=null;
 if(endpoint&&config.turnstileSiteKey){
   notice.textContent='Complete the security check before sending.';
   const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
   script.onload=()=>{widgetId=window.turnstile.render('#spam-check',{sitekey:config.turnstileSiteKey,action:'contact',callback:()=>{button.disabled=false;},'expired-callback':()=>{button.disabled=true;},'error-callback':()=>{button.disabled=true;status.textContent='The security check could not load. Please refresh and try again.';}});};
   script.onerror=()=>{notice.textContent='The security check could not load. Please refresh and try again.';};document.head.append(script);
 }
 const opened=Date.now();let sending=false;
 form.addEventListener('submit',async e=>{e.preventDefault();if(!endpoint||sending||!form.reportValidity())return;
 const token=widgetId!==null?window.turnstile.getResponse(widgetId):'';if(!token){status.textContent='Please complete the security check.';return;}
 const data=Object.fromEntries(new FormData(form));
 if(data.website){status.textContent='Your message could not be sent. Please try again.';status.dataset.state='error';return;}
 if(!data.name.trim()||!data.subject.trim()||data.message.trim().length<10){status.textContent='Please enter your name, a subject, and a message of at least 10 characters.';status.dataset.state='error';return;}
 sending=true;button.disabled=true;button.textContent='Sending…';status.textContent='';
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
 try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({...data,token,elapsedMs:Date.now()-opened}),signal:controller.signal});const result=await response.json();if(!response.ok||result.ok!==true)throw new Error('send');status.dataset.state='success';status.textContent='Your message has been sent. Thank you for getting in touch.';form.reset();}
 catch{status.dataset.state='error';status.textContent='Your message could not be sent. Your text is still here. Please try again'+'.';}
 finally{clearTimeout(timeout);sending=false;button.disabled=true;button.textContent='Send message ↗';if(widgetId!==null)window.turnstile.reset(widgetId);}
 });
}
