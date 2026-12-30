'use strict';
const root=new URL('.',document.currentScript.src).href;
const $=s=>document.querySelector(s),dialog=$('dialog'),body=$('.body'),src=s=>root+s;
const ext=(id,t)=>'<a href="'+links[id]+'">'+t+' ↗</a>';
const btn=(k,t)=>'<button class="pill" data-open="'+k+'">'+t+' ↗</button>';
const image=(s,t)=>'<img src="'+src(s)+'" alt="'+t+'">';
const items=[
['14.jpg','JSI','Posters','Systems thinking in healthcare','I designed the speaker layout and event information for a technical webinar aimed at health professionals.'],
['7.jpg','JSI','Campaigns','Data and gender-based violence','For 16 Days of Activism, I developed a social graphic explaining how health data can guide decisions about prevention and response.'],
['9.jpg','JSI','Campaigns','World Humanitarian Day','A Quality Healthcare Activity graphic recognising health teams working in conflict-affected areas.'],
['12.jpg','Kifiya','Booklets','Knowledge Series','I designed this booklet for a financial inclusion workshop with the Mastercard Foundation.'],
['11.jpg','Kifiya','Booklets','A closer look at the cover','The cover in print, showing the typography and treatment of the partner identities.']
].concat(extra);
let filtered=items;
function gallery(tag){
if(!$('#gallery'))return;
filtered=items.filter(x=>tag==='All'||x[1]===tag||x[2]===tag);
$('.tabs').innerHTML=[...new Set(['All',...items.map(x=>x[2]),...items.map(x=>x[1])])].map(t=>'<button aria-pressed="'+(t===tag)+'" data-filter="'+t+'">'+t+'</button>').join('');
$('#gallery').innerHTML=filtered.map(x=>'<button class="tile" data-open="art'+items.indexOf(x)+'"><div class="frame">'+image(x[0],x[3])+'</div><small>'+x[1]+' · '+x[2]+'</small><h3>'+x[3]+' ↗</h3></button>').join('');
}
gallery('All');
const books={};
const articles={
fer:['Ferensay Health Center','A patient arrives at reception. Before anyone can start a consultation, someone has to find the record. At Ferensay, staff described crowded mornings spent looking for paper files.','“Before, this area was overflowing with patients, especially in the mornings. We would scramble to locate records, with a large number of patients in the waiting area.”','Tringo Haymanot, records department · Excerpt from my original case study','An electronic chart made it possible to share information across departments. Staff reported that the average time from arrival to first contact with a doctor fell from about half an hour to ten minutes.','The pharmacy had a different problem. Staff needed to know what was running out and which products were approaching expiry. With a digital system, the team reported spending about two days on inventory tracking instead of ten.','I wrote the original case study for the Digital Health Activity. This is a shortened adaptation. JSI published its own version on 3 November 2025.',ext('fer','Read the published article')+' · '+ext('announce','Publication announcement')],
women:['Women leading transformation in community health','A health worker making a home visit needs to know which services a family has received and when care is due. Those details have to travel with her, even when the health post is some distance away.','“We focused on expanding the community health network by recruiting and strengthening the capacity of program managers and health workers”','Excerpt from JSI’s updated institutional article','A digital household record gives a frontline worker information she can use during a visit. It also reduces the paperwork she has to complete afterwards. The value of the technology becomes clearer when seen through those two tasks.','I interviewed health workers, documented programme activities and developed the original story in 2024. This reading note introduces that work. JSI’s March 2026 revision includes later findings and editorial changes.','',ext('women','Read JSI’s updated story')],
leku:['Training the people behind Leku Hospital’s digital records','At Leku Hospital in Sidama, a tablet on a ward round was only one visible part of the shift to electronic records. Teams across the hospital needed to learn what to enter, what to check and where to find information another department had recorded.','“Implementation of the new systems began in September 2022. End-user and on-the-job training were provided by DHA and selected health professionals from each department.”','Excerpt from my original Leku Hospital story','The Digital Health Activity worked with the Ministry of Health to prepare trainers. The hospital also received computers, scanners, barcode readers and networking equipment. Each item served a particular step in the journey from triage to consultation.','A shared record meant less time handling paper files and less risk that a patient’s history would go missing between departments.','Adapted from my bylined case study in the Digital Health Activity success-story collection.','']};
const collections={stories:['Health stories from Ethiopia',['fer','women','leku'],'Selected reporting and original excerpts. Later institutional versions are credited separately.'],kifiya:['Knowledge Series · Print photographs',['art3','art4'],'Two views of the physical booklet.']};
function edition(k){
const x=books[k],s=x?k==='issue'||k==='dec'?'':'pages/'+k+'1.jpg':k.startsWith('art')?items[Number(k.slice(3))][0]:'';
return '<button class="tile" data-open="'+k+'">'+(s?'<div class="frame">'+image(s,x?x[0]:'Printed booklet')+'</div>':'')+(x?'<small>'+x[1]+'</small>':'')+'<h3>'+(x?x[0]:articles[k]?.[0]||items[Number(k.slice(3))][3])+' ↗</h3></button>'
}
let current='',parent='',page=1,zoom=1,prior='';
function openItem(k){
if(!dialog.open){parent='';prior=document.activeElement}
else if(collections[current])parent=current;
current=k;page=zoom=1;
const c=collections[k],a=articles[k];$('#back').hidden=!parent;
if(c)body.innerHTML='<h2>'+c[0]+'</h2><p>'+c[2]+'</p><div class="grid">'+c[1].map(edition).join('')+'</div>';

else if(a)body.innerHTML='<small>JSI · Digital Health Activity</small><h2>'+a[0]+'</h2><p class="lead">'+a[1]+'</p><blockquote>'+a[2]+'</blockquote><small>'+a[3]+'</small><p>'+a[4]+'</p><p>'+a[5]+'</p><p class="note">'+a[6]+'</p>'+a[7];
else if(k.startsWith('art')){
const x=items[Number(k.slice(3))],group=parent==='kifiya'?items.slice(3,5):filtered,i=group.indexOf(x);
body.innerHTML='<small>'+x[1]+' · '+x[2]+'</small><h3>'+x[3]+'</h3><p>'+x[4]+'</p><div class="actions"><a href="'+src(x[0])+'" target="_blank" rel="noopener">Full size ↗</a>'+(group.length>1?btn('art'+items.indexOf(group[(i+1)%group.length]),'Next image'):'')+'</div>'+image(x[0],x[3]);
}
else if(k==='broadcast')body.innerHTML=image('news.jpg','News studio during conference coverage')+'<h3>EMWA · Television coverage</h3><p>I coordinated media invitations and event visibility. The reporting and footage belong to the broadcasters.</p>'+['7gevq30bQR4','3Ey5_UjMhzw'].map((v,i)=>(location.protocol==='file:'?(i?image('interview.jpg','Press interview'): ''):'<iframe title="News segment '+(i+1)+'" allowfullscreen src="https://www.youtube-nocookie.com/embed/'+v+'"></iframe>')+'<p><a href="https://www.youtube.com/watch?v='+v+'">Watch segment '+(i+1)+' on YouTube ↗</a></p>').join('');
if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return;
const {filter,open,do:op}=b.dataset;
if(filter){gallery(filter);$('.tabs [aria-pressed=true]').focus({preventScroll:true})}
if(open)openItem(open);
if(b.id==='back'){let k=parent;parent='';openItem(k)}
if(b.id==='close')dialog.close();
});
dialog.onclose=()=>{dialog.classList.remove("expanded");body.replaceChildren();prior?.focus?.({preventScroll:true})};
function route(){let h=location.hash.slice(1);if(!$('#gallery'))return;if(['health','strategy'].includes(h)){location.replace('selected-work/#'+h);return}if(['photography','gallery'].includes(h))h='design';if(document.getElementById(h))document.getElementById(h).scrollIntoView()}
addEventListener('hashchange',route);if(location.hash)route();