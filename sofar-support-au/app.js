'use strict';
const $=id=>document.getElementById(id);
const all=s=>[...document.querySelectorAll(s)];
const catalog=window.catalog;
/* lucide-static 1.91.0
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const icons={"arrow-up-right":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-arrow-up-right\"><path d=\"M7 7h10v10\" />  <path d=\"M7 17 17 7\" /></svg>","book-open":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-book-open\"><path d=\"M12 5v16\" />  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /></svg>","cable":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-cable\"><path d=\"M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z\" />  <path d=\"M17 21v-2\" />  <path d=\"M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10\" />  <path d=\"M21 21v-2\" />  <path d=\"M3 5V3\" />  <path d=\"M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z\" />  <path d=\"M7 5V3\" /></svg>","check":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-check\"><path d=\"M20 6 9 17l-5-5\" /></svg>","chevron-left":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-chevron-left\"><path d=\"m15 18-6-6 6-6\" /></svg>","chevron-right":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-chevron-right\"><path d=\"m9 18 6-6-6-6\" /></svg>","copy":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-copy\"><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" />  <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" /></svg>","ellipsis":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-ellipsis\"><circle cx=\"12\" cy=\"12\" r=\"1\" />  <circle cx=\"19\" cy=\"12\" r=\"1\" />  <circle cx=\"5\" cy=\"12\" r=\"1\" /></svg>","file-chart-column":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-file-chart-column\"><path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />  <path d=\"M8 18v-1\" />  <path d=\"M12 18v-6\" />  <path d=\"M16 18v-3\" /></svg>","lock-keyhole":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-lock-keyhole\"><circle cx=\"12\" cy=\"16\" r=\"1\" />  <rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\" />  <path d=\"M7 10V7a5 5 0 0 1 10 0v3\" /></svg>","maximize":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-maximize\"><path d=\"M8 3H5a2 2 0 0 0-2 2v3\" />  <path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" />  <path d=\"M3 16v3a2 2 0 0 0 2 2h3\" />  <path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" /></svg>","message-circle-question-mark":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-message-circle-question-mark\"><path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />  <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" />  <path d=\"M12 17h.01\" /></svg>","minus":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-minus\"><path d=\"M5 12h14\" /></svg>","monitor-smartphone":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-monitor-smartphone\"><path d=\"M10 14v4\" />  <path d=\"M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7\" />  <path d=\"M7 18h4\" />  <rect x=\"15\" y=\"9\" width=\"7\" height=\"12\" rx=\"2\" /></svg>","plus":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-plus\"><path d=\"M5 12h14\" />  <path d=\"M12 5v14\" /></svg>","shield-check":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-shield-check\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />  <path d=\"m9 12 2 2 4-4\" /></svg>","square-play":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-square-play\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />  <path d=\"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z\" /></svg>","wifi":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-wifi\"><path d=\"M12 20h.01\" />  <path d=\"M2 8.82a15 15 0 0 1 20 0\" />  <path d=\"M5 12.859a10 10 0 0 1 14 0\" />  <path d=\"M8.5 16.429a5 5 0 0 1 7 0\" /></svg>","wrench":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" class=\"lucide-wrench\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" /></svg>"};
const icon=name=>icons[name];
const lock=icon('lock-keyhole').replace('lucide-lock-keyhole','lock');
const resources=[
 [
  "SOFAR Australia",
  "Australian website",
  "https://au.sofarsolar.com/index.html",
  "SOFAR 官网 澳洲"
 ],
 [
  "SOFAR Australia",
  "Download centre",
  "https://au.sofarsolar.com/service.html#service_04",
  "downloads manuals 资料 下载 手册"
 ],
 [
  "SOFAR Australia",
  "Contact support",
  "https://au.sofarsolar.com/contact.html",
  "phone email hotline 联系方式 售后"
 ],
 [
  "Product lists & installers",
  "CEC inverter list",
  "https://cleanenergycouncil.org.au/industry-programs/products-program/inverters#approvedlist",
  "Clean Energy Council PCE 逆变器 认证 清单"
 ],
 [
  "Product lists & installers",
  "CEC battery list",
  "https://cleanenergycouncil.org.au/industry-programs/products-program/batteries#list",
  "Clean Energy Council batteries 电池 认证 清单"
 ],
 [
  "Product lists & installers",
  "Check installer accreditation",
  "https://saaustralia.com.au/accreditation-status-check/",
  "SAA Solar Accreditation Australia 安装商 资质"
 ],
 [
  "Product lists & installers",
  "CER installer guidance",
  "https://cer.gov.au/schemes/renewable-energy-target/renewable-energy-target-participants-and-industry/solar-installers-and-designers",
  "Clean Energy Regulator solar designers 安装商"
 ],
 [
  "SofarCloud",
  "App Store for iPhone",
  "https://apps.apple.com/au/app/sofarcloud/id6471079618",
  "iOS iPhone apple 下载 应用"
 ],
 [
  "SofarCloud",
  "Google Play for Android",
  "https://play.google.com/store/apps/details?id=com.sofarcloud.sofar",
  "Android app 安卓 下载 应用"
 ],
 [
  "Warranty",
  "Check warranty",
  "https://ewm.sofarsolar.com/t/sofarsolar/wss/index.html#/warrantyandrightsquery",
  "inquiry 保修 查询"
 ],
 [
  "Warranty",
  "Submit a claim",
  "https://ewm.sofarsolar.com/t/sofarsolar/wss/index.html#/repair",
  "RMA 保修 申请"
 ],
 [
  "Warranty",
  "Warranty extension",
  "https://ewm.sofarsolar.com/t/sofarsolar/wss/index.html#/insurance",
  "延保"
 ],
 [
  "Warranty",
  "Inverter warranty terms · AU",
  "https://www.sofarsolar.com/upload/file/20261022/1792640430793010280.pdf",
  "warranty V2.5 2025 ESI HYD 逆变器 保修 条款"
 ]
];
const wifiOrder=['604eeffba03c6addf4e573ba','07360565bc37ea1a3e57fa3c','8817b42aae59046f63701bdc','9671e7b27ccd4bebc2c626e4','339056d9cbc712877b5601e9','b00d43de7b4a588ba0378604'];
function rankAndGroup(rows,q){
 if(q.includes('wifi')){
  const scoped=rows.filter(r=>wifiOrder.includes(r.id));
  if(scoped.length&&!rows.some(r=>r.category==='Apps'&&/solarman|smart|business|quick/.test(q)))return scoped.sort((a,b)=>wifiOrder.indexOf(a.id)-wifiOrder.indexOf(b.id));
 }
 return rows.sort((a,b)=>a.rank-b.rank||Number(b.category==='Apps')-Number(a.category==='Apps')||Number(b.category==='Manual')-Number(a.category==='Manual'));
}
const types={Apps:'App & Web',Notes:'Field notes',FAQ:'FAQ',Resources:'Official links',Manual:'Manuals',Installation:'Installation',Wiring:'Wiring diagrams',Datasheet:'Datasheets',Monitoring:'Monitoring & Wi-Fi',Video:'Videos',Warranty:'Warranty',Troubleshooting:'Troubleshooting'};
const kinds={email:'Email',wechat:'WeChat',whatsapp:'WhatsApp',manual:'Manuals',ocr:'OCR / Images',asr:'Transcripts',media_visual:'Video frames',training_notes:'Notes',slides:'Slides',document:'Documents',webpage:'Web',workbook:'Spreadsheets',protocol_map:'Protocols',forwarded_chat:'Forwarded messages'};
const products=[['PowerAll','ESI S1'],['ESI T1','Three-phase'],['HYD','Hybrid inverters'],['BTS','Battery storage']];
const topics={"Manual": "book-open", "Datasheet": "file-chart-column", "Installation": "wrench", "Apps": "monitor-smartphone", "Monitoring": "wifi", "Video": "square-play", "Wiring": "cable", "Warranty": "shield-check", "FAQ": "message-circle-question-mark"};
let authorised=false,staff=false,active='',ticket=0,alpha=false,scrollYList=0;
let current=[],note='';
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls)=>{const e=make('button',text,cls);e.type='button';e.onclick=fn;return e};
function link(label,url,download=false){
 const a=make('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';if(download)a.download=download;return a;
}
const norm=x=>String(x||'').normalize('NFKC').toLowerCase().replace(/wi[\s‐‑–—-]*fi\b/g,'wifi').replace(/配网|无线联网|无线网络/g,'wifi').replace(/([\u3400-\u9fff])(?=[a-z0-9])|([a-z0-9])(?=[\u3400-\u9fff])/g,'$& ').replace(/[‐‑–—-]/g,' ').replace(/\s+/g,' ').trim();
const checked=id=>all('#'+id+' input:checked').map(n=>n.value);
const val=id=>$(id).value.trim();
const isMobile=()=>matchMedia('(max-width:700px)').matches;
const isLocal=['localhost','127.0.0.1'].includes(location.hostname)&&location.protocol.startsWith('http');
function api(path,method='GET',body){
 return fetch(path,{method,body,headers:{'X-Centre':'1'},cache:'no-store',credentials:'same-origin'});
}
for(const [family,label] of products){
 const b=btn('',()=>browse('',family));
 const im=make('img');im.alt='';im.src='assets/'+family.replace(' ','-')+'.png';
 b.append(im,family,make('small',label));$('products').append(b);
}
for(const id of Object.keys(topics)){
 if(!catalog.some(r=>matchesTab(r,id)))continue;
 const b=btn('',()=>browse(id),'topic');b.innerHTML=icon(topics[id]);b.append(types[id]);b.insertAdjacentHTML('beforeend',icon('chevron-right'));$('topics').append(b);
}
const primaryLinks=[1,3,4];
const resourceAnchor=i=>link(resources[i][1],resources[i][2]);
for(const i of primaryLinks)$('quick').append(resourceAnchor(i));
const columns=new Map();
for(const [i,[group,title,url,keywords]] of resources.entries()){
 catalog.push({id:'external-'+i,category:'Resources',title,scope:'AU · '+group,family:group,keywords,url,format:'Official link',externalIndex:i});
 if(primaryLinks.includes(i))continue;
 if(!columns.has(group)){
  const column=make('div');column.append(make('b',group));columns.set(group,column);$('directory').append(column);
 }
 columns.get(group).append(resourceAnchor(i));
}
for(const [id,group] of [['types',types],['kinds',kinds]]){
 for(const [key,name] of Object.entries(group)){
  if(id==='types'&&!catalog.some(r=>matchesTab(r,key)))continue;
  const label=make('label'),c=make('input');c.type='checkbox';c.value=key;label.append(c,name);$(id).append(label);
 }
}
for(const family of new Set(catalog.filter(r=>r.category!=='Resources').map(r=>r.family)))$('family').add(new Option(family,family));
function contextual(r){
 if(r.private||r.category==='Resources')return null;
 let ids=[];
 if(r.category==='Warranty')ids=[9,10,11,12];
 else if(r.title.toLowerCase().includes('sofarcloud'))ids=[7,8];
 else if(r.family==='BTS')ids=[4,1];
 else if(['PowerAll','HYD','ESI T1'].includes(r.family))ids=[3,4,1];
 else ids=[1,2];
 const el=make('div',null,'contextlinks');
 el.append(make('small','Official resources'),make('br'),...ids.map(resourceAnchor));
 return el;
}
function filters(open){document.body.classList.toggle('filtering',open);$('advanced').hidden=!open;$('filter').setAttribute('aria-expanded',String(open))}
function reset(){
 $('topicChoice').value='';const q=val('q');HTMLFormElement.prototype.reset.call($('search'));$('q').setCustomValidity('');$('q').value=q;alpha=false;active='';
}
function dismiss(){
 focusReader(false);
 document.body.classList.remove('reading');$('detail').replaceChildren();
}
function clear(){
 ticket++;reset();$('q').value='';filters(false);dismiss();current=[];$('results').replaceChildren();$('tabs').replaceChildren();$('notice').textContent='';$('total').textContent='';
 $('library').hidden=true;$('library').classList.remove('links-only');document.body.classList.remove('browsing');
}
function home(){
 clear();history.replaceState(null,'','#home');window.scrollTo(0,0);
}
function browse(type='',family='',query=''){
 clear();$('q').value=query;$('family').value=family;active=type;
 history.replaceState(null,'','#library');window.scrollTo(0,0);run();
}
function identity(on){
 staff=on;document.body.classList.toggle('staff',staff);
 $('identity').innerHTML=staff?lock+'Staff':'Public';
 $('staffFields').hidden=$('regex').hidden=!staff;
 $('preview').hidden=!authorised;$('preview').textContent=staff?'View as public':'Back to staff';
 $('login').textContent=authorised?'Sign out':'Staff sign in';
}
$('login').onclick=async()=>{
 if(!authorised){$('error').textContent='';$('signin').showModal();return}
 clear();identity(false);if(!isLocal)document.cookie='centre_hint=; Max-Age=0; Path=/; Secure; SameSite=Strict';
 try{if(!(await api('/auth','DELETE')).ok)throw Error();authorised=false;identity(false);home()}
 catch{alert('Sign-out could not be confirmed. Close this browser and retry.')}
};
$('pass').onsubmit=async e=>{
 e.preventDefault();const pass=$('password').value;$('password').value='';
 try{
  const r=await api('/auth','POST',pass);
  if(!r.ok){$('error').textContent=r.status===403?'Staff access is unavailable on this network.':r.status===429?'Please wait one minute.':r.status===401?'Check your team passcode.':'Staff service unavailable. Public search is still available.';return}
  authorised=(await r.json()).staff;if(!isLocal&&authorised)document.cookie='centre_hint=1; Max-Age=28800; Path=/; Secure; SameSite=Strict';identity(authorised);$('signin').close();home();$('q').focus();
 }catch{$('error').textContent='Service unavailable.'}
};
$('cancel').onclick=()=>$('signin').close();
$('signin').onclose=()=>{$('password').value=''};
$('preview').onclick=()=>{home();identity(!staff)};
$('reset').onclick=reset;
$('clear').onclick=()=>browse();
$('filter').onclick=()=>filters($('advanced').hidden);
$('edit').onclick=()=>{filters(true);window.scrollTo(0,0)};
$('search').onsubmit=e=>{e.preventDefault();active='';run()};
$('sort').onclick=()=>{alpha=!alpha;render()};
$('back').onclick=()=>{document.body.classList.remove('reading');window.scrollTo(0,scrollYList)};
for(const b of all('#popular button'))b.onclick=()=>browse('','',b.textContent);
document.addEventListener('keydown',e=>{
 if(!document.body.classList.contains('focus-reader')&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();$('q').focus()}
 if(e.key==='Escape'&&document.body.classList.contains('focus-reader')){focusReader(false);return}
 if(e.key==='Escape'&&document.body.classList.contains('reading'))$('back').click();
});
function approximate(word,text){
 if(text.includes(word))return true;
 if(word.length<4)return false;
 return text.split(/\s+/).some(t=>{
  if(Math.abs(t.length-word.length)>1)return false;
  let i=0,j=0,errors=0;
  while(i<word.length&&j<t.length){
   if(word[i]===t[j]){i++;j++;continue}
   if(++errors>1)return false;
   if(word.length>=t.length)i++;
   if(word.length<=t.length)j++;
  }
  return errors+word.length-i+t.length-j<=1;
 });
}
const entryTitle=r=>r.title;
function matchesTab(r,t){
 if(!t)return true;
 if(t==='Apps')return r.family==='Monitoring'&&/\b(?:app|web)\b/i.test(r.title);
 if(t==='Monitoring')return r.category==='Monitoring'||r.family==='Monitoring';
 return r.category===t;
}
function openFAQ(r,box){
 const section=make('article',null,'surface guide-text');
 section.append(make('h2',r.title),make('p',r.answer,'intro'),make('p',r.zhAnswer,'translation'));
 const block=make('div',null,'source-links');
 block.append(make('small','Related references'));
 for(const [id,n,label,external] of r.links){
  const ref=catalog.find(d=>d.id===id);
  block.append(link(label+' ↗',external||ref.url+'#page='+n));
 }
 section.append(block);box.append(section);
}
function smartFaultQuery(input){
 const value=input.normalize('NFKC');
 const fault=/(^|[^a-z0-9])(?:(?:报错|故障码?|报警码?|告警码?|错误码?|error(?:\s*code)?|fault(?:\s*code)?|alarm(?:\s*code)?)\s*[:#-]?\s*)?(?:id\s*[:#-]?\s*)?(\d{3})(?:\s*(?:报错|故障码?|报警码?|告警码?|错误码?|error|fault|alarm))?(?![a-z0-9])/gi;
 return value.replace(fault,(m,p,n)=>m.trim()===n&&value.trim()!==n?m:p+' '+n+' ').replace(/\s+/g,' ').trim();
}
function publicMatches(q){
 const mode=val('mode'),family=val('family'),region=val('region'),format=val('format'),selected=checked('types');
 const rows=[];
 const smart=smartFaultQuery(q).replace(/数据采集器|采集棒/g,'采集器').replace(/^(?:如何|怎么|怎样|请问)(?:连接|设置|配置)?/,'')
  .replace(/路由器换了|换了路由器|更换路由器|logger offline|reconnect wi[\s-]*fi/gi,'wifi')
  .replace(/(?:wi[\s-]*fi)(?:怎么配网|配置|设置|配网|怎么连接)/gi,'wifi');
 const query=norm(mode==='literal'?q:smart).replace(/workmode/g,'work mode').replace(/[?？!]$/,''),words=query.split(' ').filter(w=>w&&!['how','can','do','i','my','to','the','a','is','for','on','where','find','please','an','in'].includes(w));
 if(query&&!words.length)words.push(query);
 for(const item of catalog){
  if(family&&item.family!==family||region&&!item.scope.includes(region)||selected.length&&!selected.some(t=>matchesTab(item,t)))continue;
  if(format&&(format==='image'?!['PNG','JPG','JPEG'].includes(item.format):format!==item.format))continue;
  const title=item.title+' '+item.family+' '+item.category+' '+item.scope;
  const metadata=[title,item.format,item.keywords,item.note,item.answer,item.zhAnswer].filter(Boolean).join(' ');
  const match=text=>{
   if(!query)return true;
   if(mode==='literal')return text.toLowerCase().includes(q.toLowerCase());
   const source=norm(text);
   return words.every(w=>mode==='fuzzy'?approximate(w,source):/^(ap|ct|sn|dc|ac|esi|rma|bms|soc|dod|pv|tou|faq|ip|app|bts|hyd)$/.test(w)?new RegExp('(^|[^a-z])'+w+'([^a-z]|$)').test(source):source.includes(w));
  };
  const section=query&&!match(title)&&(item.sections||[]).find(d=>match([title,d.en,d.zh,d.keywords].join(' ')));
  const meta=match(metadata)||section;
  const page=meta?-1:(item.pages||[]).findIndex(p=>match(p));
  if(!meta&&page<0)continue;
  const row={...item,rank:match(title)||section?0:meta?1:2};

  if(query.includes('wifi')&&item.id===wifiOrder[0])row.page=2;
  if(query.includes('wifi')&&item.id===wifiOrder[5])row.page=14;
  if(section)row.page=section.page;
  else if(page>=0)row.page=page+1;
  rows.push(row);
 }
 return rankAndGroup(rows,query);
}
async function run(){
 const id=++ticket,q=val('q'),selected=checked('kinds'),mode=val('mode');
 if(onlyConflicts()){alert('Public filters and staff-only filters cannot be combined. Clear one group.');return}
 function onlyConflicts(){return staff&&(checked('types').length||val('format')||val('access')==='Public')&&(selected.length||val('sender')||val('from')||val('to')||val('access')==='Private'||mode==='regex')}
 if(selected.length>4){alert('Select up to four internal sources.');return}
 if(val('from')&&val('to')&&val('from')>val('to')){alert('Check the date range.');return}
 const onlyStaff=staff&&(selected.length||val('sender')||val('from')||val('to')||mode==='regex'||val('access')==='Private');
 if(onlyStaff&&!q){$('q').focus();$('q').setCustomValidity('Enter a search term for staff records.');$('q').reportValidity();return}
 $('library').hidden=false;document.body.classList.add('browsing');dismiss();filters(false);window.scrollTo(0,0);
 history.replaceState(null,'',active?'#'+active:'#library');
 note='';current=onlyStaff?[]:publicMatches(q);
 const internal=staff&&q&&val('access')!=='Public'&&!checked('types').length&&!val('format');
 if(internal){
  note='Searching staff records…';render();
  try{
   const r=await api('/find','POST',JSON.stringify({query:q,mode,kinds:selected,model:val('family'),region:val('region')}));
   if(ticket!==id)return;
   if(r.status===401||r.status===403){
    authorised=false;identity(false);const saved=q;clear();$('q').value=saved;
    await run();$('notice').textContent='Staff access unavailable. Showing public results only.';$('notice').hidden=false;return;
   }
   if(!r.ok)throw Error();
   const data=await r.json();if(ticket!==id)return;
   const match=data.rows.filter(row=>{
    const date=(row.date||'').slice(0,10);
    return norm(row.sender+' '+row.title).includes(norm(val('sender')))&&(!val('from')||date&&date>=val('from'))&&(!val('to')||date&&date<=val('to'));
   });
   current.push(...match);
   note=[data.degraded?'Local text matching · semantic provider off or unavailable.':'',data.truncated?'Showing a limited set of records.':''].join(' ').trim();
  }catch{if(ticket!==id)return;note='Staff search could not complete. Check the search mode or service.'}
 }else if(staff&&!q)note='Browse public resources or enter a query to search internal records.';
 else if(staff&&(checked('types').length||val('format')))note='Topic and format filters apply to the public library.';
 render();
}
$('search').oninput=()=>$('q').setCustomValidity('');
function officialRow(r){
 const row=make('div',null,'official-row');
 const a=link('',r.url);
 a.append(make('span',r.title),make('small',new URL(r.url).hostname.replace(/^www[.]/,'')));
 const arrow=make('span');arrow.innerHTML=icon('arrow-up-right');a.append(arrow);
 const copy=tool('Copy '+r.title+' link','copy',async()=>{
  const previous=copy.innerHTML;
  try{await navigator.clipboard.writeText(r.url);copy.innerHTML=icon('check')}
  catch{copy.textContent='Select';const range=document.createRange();range.selectNodeContents(a);window.getSelection().removeAllRanges();window.getSelection().addRange(range)}
  setTimeout(()=>copy.innerHTML=previous,1800);
 });
 row.append(a,copy);return row;
}
function fitCategories(){
 const bar=$('tabs'),picker=$('categoryPicker');
 if($('library').hidden||!bar.children.length)return;
 bar.hidden=false;picker.hidden=true;
 $('library').classList.remove('stack-controls');
 if(bar.scrollWidth>bar.clientWidth+1||$('total').scrollWidth>$('total').clientWidth+1)
  $('library').classList.add('stack-controls');
 if(bar.scrollWidth>bar.clientWidth+1){
  bar.hidden=true;picker.hidden=false;
 }
}
window.addEventListener('resize',fitCategories);
document.fonts.ready.then(fitCategories);
function render(){
 dismiss();$('tabs').replaceChildren();$('results').replaceChildren();
 $('sort').textContent=alpha?'Relevance':'A–Z';
 const tabs=['',...new Set(['Manual','Apps','Video','Wiring','Installation','Datasheet','Monitoring','Warranty','Resources',...current.filter(r=>r.private).map(r=>r.category),'Notes','FAQ'])];

 for(const t of tabs){
  if(t&&t!==active&&!current.some(r=>matchesTab(r,t)))continue;
  const b=btn(types[t]||kinds[t]||'All',()=>{active=t;history.replaceState(null,'',types[t]?'#'+t:'#library');render()});
  b.setAttribute('aria-current',String(t===active));$('tabs').append(b);
 }
 const picker=$('categoryPicker');
 picker.replaceChildren(...[...$('tabs').children].map((b,i)=>new Option(b.textContent,String(i),false,b.getAttribute('aria-current')==='true')));
 picker.onchange=()=>$('tabs').children[Number(picker.value)].click();
 const tab=$('tabs').querySelector('[aria-current=true]');
 if(tab){
  const strip=$('tabs'),x=tab.offsetLeft-strip.offsetLeft;
  if(x<strip.scrollLeft||x+tab.offsetWidth>strip.scrollLeft+strip.clientWidth)
   strip.scrollLeft=Math.max(0,x+tab.offsetWidth-strip.clientWidth+15);
 }
 let rows=current.filter(r=>matchesTab(r,active));
 $('topicChoice').hidden=true;
 if(alpha)rows.sort((a,b)=>entryTitle(a).localeCompare(entryTitle(b)));
 $('notice').textContent=note;$('notice').hidden=!note;
 $('total').textContent=rows.length+' result'+(rows.length===1?'':'s')+(val('family')?' · '+val('family'):'');
 fitCategories();
 const linksOnly=rows.length>0&&rows.every(r=>r.category==='Resources');
 $('library').classList.toggle('links-only',linksOnly);
 if(linksOnly){
  for(const group of new Set(rows.map(r=>r.family))){
   const section=make('section',null,'link-group');
   section.append(make('h2',group));
   for(const r of rows.filter(r=>r.family===group))section.append(officialRow(r));
   $('results').append(section);
  }
  $('results').scrollTop=0;
  return;
 }
 for(const r of rows){
  if(r.category==='Resources'){
   $('results').append(officialRow(r));continue;
  }
  const b=btn('',()=>{if(!document.body.classList.contains('reading'))scrollYList=window.scrollY;show(r,b);if(isMobile()){document.body.classList.add('reading');window.scrollTo(0,0)}},'result');
  const meta=make('small');
  if(r.private)meta.innerHTML=lock+'Private · ';
  meta.append(types[r.category]||kinds[r.category]||r.category);
  if(r.rank===999)meta.append(' · Related');
  if(r.note)meta.append(make('span','Note','note-label'));
  if(r.private||!active||r.note)b.append(meta);
  b.append(make('b',r.title),make('small',[r.category==='Wiring'?'':r.family,r.scope,r.page?'p. '+r.page:''].filter(Boolean).join(' · ')));
  if(r.private&&r.sender)b.append(make('small',r.sender));
  if(r.summary)b.append(make('p',r.summary));
  $('results').append(b);
 }
 if(!rows.length)$('results').append(make('p','No matches. Try a model number or clear the filters.'));
 else if(!isMobile())show(rows.find(r=>r.category!=='Resources'),$('results').querySelector('.result'));
}
function tool(label,svg,action){
 const el=btn('',action,'tool');el.innerHTML=icon(svg);el.title=label;el.setAttribute('aria-label',label);return el;
}
function focusReader(on){
 if(on===document.body.classList.contains("focus-reader"))return;
 document.body.classList.toggle('focus-reader',on);
 const expand=$('expand');
 if(expand){
  const label=on?'Done':'Full view';
  expand.title=label;expand.setAttribute('aria-label',label);
  expand.innerHTML=icon(on?'chevron-left':'maximize');expand.append(label);
 }
 const scroller=$('sheets');
 if(scroller){
   const position=scroller.saved;
   if(on)scroller.saved={y:scroller.scrollTop,x:scroller.scrollLeft,width:scroller.querySelector('.pages').style.width};
   requestAnimationFrame(()=>{
    if(!scroller.isConnected)return;
    if(!on&&position){scroller.querySelector('.pages').style.width='100%';scroller.scrollTop=position.y;scroller.scrollLeft=position.x;scroller.saved=null;const scale=document.querySelector('.zoom');if(scale)scale.textContent='Fit'}
    else scroller.go(scroller.current);
   });
 }
}
function menuFor(r,url){
 const pop=make('details',null,'tools-menu');
 const button=make('summary');button.title='More options';button.setAttribute('aria-label','More options');
 button.innerHTML=icon('ellipsis');
 const items=make('div',null,'popover');
 const external=url.startsWith('https:');
 if(!external||r.format==='PDF'){
  const original=link(r.category==='Apps'?'Open PDF ↗':'Open original ↗',url);
  original.onclick=()=>{const p=$('sheets')?.current||r.page;if(p)original.href=r.url+'#page='+p};
  items.append(original);
 }
 if(!r.private){
  if(!external)items.append(link('Download',r.url,r.title.replace(/[^\w .-]/g,'_')+'.'+r.format.toLowerCase()));
  if(location.protocol==='https:'||isLocal)items.append(btn(external?'Copy source link':isLocal?'Copy preview link':'Copy public link',async e=>{
   const target=e.currentTarget,u=new URL(location.href);u.search='';
   const page=$('sheets')?.current||r.page;
   u.hash='item-'+r.id+(page?'-'+page:'');
   try{await navigator.clipboard.writeText(external?r.url+(page?'#page='+page:''):u.href);target.textContent='Copied'}
   catch{target.textContent='Unable to copy'}
  }));
  const related=contextual(r);if(related)items.append(related);
 }
 pop.append(button,items);return pop;
}
document.addEventListener('click',e=>{
 for(const p of all('.tools-menu[open]'))if(!p.contains(e.target))p.open=false;
});
let pdfModule;
function nativePDF(holder,r,n){
 const f=make('iframe');f.className='staff-reader';f.title=r.title;
 f.referrerPolicy='no-referrer';
 f.src=r.url+'#page='+n+'&toolbar=0&navpanes=0&view=FitH';
 holder.replaceChildren(f);
}
function officialPages(box,bar,r){
 const holder=make('div',null,'pdf-source');
 box.append(holder);
 const start=r.page||1;
 const loading=make('div','Loading PDF…','pdf-wait');
 holder.append(loading);
 const signal=new AbortController();
 let task,doc,observer;
 const dispose=()=>{
  signal.abort();observer?.disconnect();task?.destroy().catch(()=>{});
 };
 const tree=new MutationObserver(()=>{if(!holder.isConnected){tree.disconnect();dispose()}});
 tree.observe(box,{childList:true});
 (async()=>{
  pdfModule??=import('./assets/pdf.min.js');
  const src=r.category==='Apps'?new URL(r.url,document.baseURI):new URL(new URL(r.url).pathname,'https://d2geb4po9wqbuu.cloudfront.net');
  const [lib,res]=await Promise.all([pdfModule,fetch(src,{headers:{Range:'bytes=0-'},credentials:'omit',referrerPolicy:'no-referrer',signal:signal.signal})]);
  if(!res.ok||!res.headers.get('content-type')?.includes('pdf'))throw Error();
  const bytes=await res.arrayBuffer();
  const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes),0,12),b=>b.toString(16).padStart(2,'0')).join('');
  if(sha!==r.id||signal.signal.aborted)throw Error();
  lib.GlobalWorkerOptions.workerSrc=new URL('./assets/pdf.worker.min.js',document.baseURI).href;
  task=lib.getDocument({data:new Uint8Array(bytes),isEvalSupported:false,useWasm:false,wasmUrl:new URL('./assets/',document.baseURI).href,useWorkerFetch:true,useSystemFonts:true});
  doc=await task.promise;
  const target=await doc.getPage(Math.min(start,doc.numPages));
  if(!holder.isConnected)return;
  const rect=target.getViewport({scale:1});
  const placeholder=Array.from({length:doc.numPages},()=>[null,rect.width,rect.height]);
  holder.replaceChildren();
  documentPages(holder,bar,{...r,previews:placeholder},(view,pages)=>{
   const pending=new WeakMap();
   observer=new IntersectionObserver(entries=>{
    for(const {target:canvas,isIntersecting} of entries){
     if(!isIntersecting){
      pending.get(canvas)?.cancel?.();pending.delete(canvas);
      canvas.width=canvas.height=1;
      continue;
     }
     if(pending.has(canvas))continue;
     const job={};pending.set(canvas,job);
     (async()=>{
      const page=await doc.getPage(+canvas.dataset.page);
      if(pending.get(canvas)!==job||!holder.isConnected)return;
      const width=Math.min(2600,Math.max(1350,canvas.clientWidth*devicePixelRatio));
      const vp=page.getViewport({scale:width/page.getViewport({scale:1}).width});
      canvas.width=Math.round(vp.width);canvas.height=Math.round(vp.height);
      canvas.style.aspectRatio=vp.width+'/'+vp.height;
      const rendering=page.render({canvasContext:canvas.getContext('2d'),viewport:vp});
      job.cancel=()=>rendering.cancel();
      await rendering.promise;
      canvas.dataset.loaded='true';
     })().catch(e=>{
      if(e.name!=='RenderingCancelledException'&&holder.isConnected&&pending.get(canvas)===job){
       observer.disconnect();nativePDF(holder,r,view.current);
      }
     });
    }
   },{root:view,rootMargin:'400px 0px'});
   for(const canvas of pages.children)observer.observe(canvas);
  });
 })().catch(()=>{if(holder.isConnected)nativePDF(holder,r,start)});
}
function documentPages(box,bar,r,bind){
 const view=make('div',null,'sheets');view.id='sheets';view.tabIndex=0;
 const pages=make('div',null,'pages');
 const counter=make('input');counter.inputMode='numeric';counter.setAttribute('aria-label','Page number');
 const controls=make('div',null,'pager'),count=r.previews.length;
 view.current=Math.min(count,Math.max(1,Number(r.page)||1));
 counter.value=view.current;
 const display=make('span','/ '+count);
 const setZoom=change=>{
  const old=view.scrollTop,oldHeight=view.scrollHeight;
  const zoom=Math.max(60,Math.min(260,change===0?100:parseInt(pages.style.width||100)+change));
  pages.style.width=zoom+'%';scale.textContent=zoom===100?'Fit':zoom+'%';
  view.scrollTop=old*view.scrollHeight/oldHeight;view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;
 };
 const scale=btn('Fit',()=>setZoom(0),'zoom');scale.title='Fit width';
 controls.append(counter,display,tool('Zoom out','minus',()=>setZoom(-20)),scale,tool('Zoom in','plus',()=>setZoom(20)));
 bar.append(controls);
 for(const [index,[url,width,height]] of r.previews.entries()){
  if(bind){
   const canvas=make('canvas');canvas.width=canvas.height=1;canvas.style.aspectRatio=width+'/'+height;
   canvas.dataset.page=index+1;canvas.setAttribute('aria-label','Page '+(index+1));pages.append(canvas);continue;
  }
  const img=make('img');img.width=width;img.height=height;img.decoding='async';
  img.loading=index===view.current-1?'eager':'lazy';img.alt='Page '+(index+1);img.src=url;pages.append(img);
 }
 view.append(pages);box.append(view);
 view.go=n=>{
   view.current=Math.max(1,Math.min(count,Math.floor(Number(n))||1));
   const page=pages.children[view.current-1];
   view.scrollTop+=page.getBoundingClientRect().top-view.getBoundingClientRect().top-12;
   counter.value=view.current;
 };
 counter.onchange=()=>view.go(counter.value);
 counter.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();view.go(counter.value);view.focus({preventScroll:true})}};
 view.onscroll=()=>{
  const y=view.getBoundingClientRect().top+view.clientHeight*.33;
  let n=1;for(const el of pages.children){if(el.getBoundingClientRect().top>y)break;n++}
  view.current=Math.max(1,n-1);if(document.activeElement!==counter)counter.value=view.current;
 };
 requestAnimationFrame(()=>{view.go(view.current);if(bind&&view.isConnected)bind(view,pages)});
}
function show(r,b){
 focusReader(false);
 const box=$('detail');box.replaceChildren();$('pane').scrollTop=0;
 for(const e of all('.chosen'))e.classList.remove('chosen');b.classList.add('chosen');
 if(r.category==='FAQ'){openFAQ(r,box);return}
 const url=r.url+(r.page?'#page='+r.page:'');
 const external=url.startsWith('https:'),pdf=Boolean(r.previews?.length);
 const bar=make('div',null,'readerbar');
 const expand=tool('Full view','maximize',()=>focusReader(!document.body.classList.contains('focus-reader')));
 expand.id='expand';expand.append('Full view');
 const label=make('strong',r.title);label.title=r.title+' · '+r.scope;
 bar.append(label);box.append(bar);
 if(r.sections?.length){
  const picker=make('select',null,'jump-page');picker.setAttribute('aria-label','Jump to page');
  picker.add(new Option('Jump to page',''));
  for(const entry of r.sections)picker.add(new Option('p. '+(entry.original||entry.page)+' · '+entry.en+' / '+entry.zh,entry.page));
  picker.onchange=()=>{
   if(!picker.value)return;
   const sheet=$('sheets');
   if(sheet)sheet.go(picker.value);
   else show({...r,page:Number(picker.value)},b);
  };
  bar.append(picker);
 }
 if(pdf)documentPages(box,bar,r);
 const officialManual=r.format==='PDF'&&(r.category==='Apps'||r.url.startsWith('https://www.sofarsolar.com/upload/file/'));
 if(r.private)bar.append(link('Full view ↗',url));
 else if(officialManual||!external||r.category==='Video')bar.append(expand);
 bar.append(menuFor(r,url));
 if(pdf)return;
 if(officialManual){officialPages(box,bar,r);return}
 if(r.private){
  const frame=make('iframe');frame.title=r.title;frame.src=url;frame.className='staff-reader';box.append(frame);return;
 }
 const stage=make('div',null,'surface');box.append(stage);
 if(r.category==='Video'){
  const source=new URL(r.url);
  const id=source.hostname==='youtu.be'?source.pathname.slice(1):source.searchParams.get('v');
  if(/^[\w-]{11}$/.test(id)){
   const player=make('iframe');player.className='video';player.title=r.title;
   player.referrerPolicy='strict-origin-when-cross-origin';
   player.allow='encrypted-media; picture-in-picture; fullscreen';
   player.allowFullscreen=true;
   player.src='https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&rel=0';
   stage.append(player);
  }
  const info=make('div',null,'video-caption');
  info.append(make('small',r.scope),link('YouTube ↗',url));stage.append(info);
  return;
 }
 if(external){
  stage.classList.add('external');
  stage.append(make('small',r.family+' · '+new URL(url).hostname),make('h2',r.title),make('p',r.scope));
  if([3,4].includes(r.externalIndex))stage.append(make('p','Check the exact model and listing dates. Grid connection and rebate requirements are separate.'));
  if(r.externalIndex===12)stage.append(make('p','Inverters and specified accessories · AU V2.5. Check the terms applicable to your purchase date.'));
  stage.append(link(r.category==='Resources'?'Open official website ↗':officialManual?'Open PDF in a new tab ↗':'Open official document ↗',url));
  return;
 }
 if(r.note){
  const line=make('aside',null,'diagram-note');
  line.append(make('b','Note'),document.createTextNode(r.note));stage.append(line);
 }
 const img=make('img');img.alt=r.title;img.src=url;const a=btn('',()=>focusReader(!document.body.classList.contains('focus-reader')),'diagram');a.append(img);stage.append(a);
}
matchMedia('(max-width:700px)').addEventListener('change',e=>{
 if(!e.matches&&!$('library').hidden&&!$('detail').childElementCount&&current.length)render();
});
function route(){
 const t=location.hash.slice(1);
 const match=/^item-([0-9a-f]{24})(?:-(\d+))?$/.exec(t);
 if(match){
  const r=catalog.find(item=>item.was===match[1]||item.id===(match[1]==='ee3f0d861c208c62bc5dd04e'?wifiOrder[0]:match[1]));
  if(r){clear();$('library').hidden=false;document.body.classList.add('browsing');current=[{...r,page:Number(match[2])||undefined}];note='';render();if(isMobile())$('results').firstChild.click();return}
 }
 if(['Luke','SOP'].includes(t)){browse(({Luke:'Notes',SOP:'FAQ'})[t]);return}
 if(t==='library'||types[t])browse(t==='library'?'':t);else home();
}
window.addEventListener('hashchange',route);
for(const a of all('header a[href^="#"], footer a[href^="#"]'))a.onclick=e=>{e.preventDefault();const t=a.hash.slice(1);if(t==='home')home();else browse(t==='library'?'':t)};
const connected=false;
// Public GitHub Pages. Only a separate trusted site handles staff login.
route();
