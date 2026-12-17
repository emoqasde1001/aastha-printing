import * as THREE from 'three';

/* ---------------- data ---------------- */
const C={red:'#E31E24',blue:'#4472C4',plum:'#B44FA4',amber:'#E89F26',leaf:'#1F4D23',gold:'#F5B21F',cream:'#FDEBD0',ink:'#141414'};
const COLS=[
  {id:'Business',title:'Business Stationery',line:'Cards, letterheads & books'},
  {id:'Outdoor',title:'Outdoor Advertising',line:'Flex, boards & standees'},
  {id:'Events',title:'Weddings & Events',line:'Invitations & backdrops'},
  {id:'Merch',title:'Merchandise',line:'Stickers, mugs, tees & IDs'},
  {id:'Design',title:'Design Studio',line:'Logos & brand artwork'},
];
const P=[
 {id:'vc',name:'Visiting Cards',cat:'Business',art:'card',bg:'#F6D9B8',d:'Matte, gloss or textured board, with optional lamination and rounded corners.',o:'3.5 × 2 in'},
 {id:'lh',name:'Letterheads',cat:'Business',art:'letter',bg:'#D6E2F5',d:'Branded letterheads for offices, clinics, schools and firms.',o:'A4'},
 {id:'bb',name:'Bill Books',cat:'Business',art:'bill',bg:'#EBD3E7',d:'Numbered bill and receipt books with carbonless copies.',o:'A5 / A4'},
 {id:'br',name:'Brochures',cat:'Business',art:'fold',bg:'#FBE3B6',d:'Single sheet, bi-fold and tri-fold brochures and pamphlets.',o:'A4 / A5'},
 {id:'cl',name:'Calendars & Diaries',cat:'Business',art:'cal',bg:'#CFE0CF',d:'Wall and table calendars and branded diaries.',o:'Wall / Table'},
 {id:'fx',name:'Flex Banners',cat:'Outdoor',art:'banner',bg:'#F7CACA',d:'Weather-resistant flex for shops, events and hoardings.',o:'Any size'},
 {id:'sb',name:'Shop Boards',cat:'Outdoor',art:'board',bg:'#CFE0CF',d:'Front-lit, back-lit and ACP signboards for storefronts.',o:'Custom'},
 {id:'sd',name:'Standees',cat:'Outdoor',art:'standee',bg:'#D6E2F5',d:'Roll-up and X-standees for counters and exhibitions.',o:'2.5 × 6 ft'},
 {id:'vy',name:'Vinyl Branding',cat:'Outdoor',art:'vinyl',bg:'#EBD3E7',d:'Glass, vehicle and wall branding with vinyl and one-way vision.',o:'Custom'},
 {id:'wc',name:'Wedding Cards',cat:'Events',art:'invite',bg:'#F6D9B8',d:'Traditional and modern designs in Marathi, Hindi or English.',o:'Many styles'},
 {id:'ev',name:'Event Backdrops',cat:'Events',art:'backdrop',bg:'#FBE3B6',d:'Stage backdrops, welcome banners and photo walls.',o:'Any size'},
 {id:'st',name:'Stickers & Labels',cat:'Merch',art:'sticker',bg:'#CFE0CF',d:'Product labels, die-cut stickers and roll labels.',o:'Any shape'},
 {id:'mg',name:'Printed Mugs',cat:'Merch',art:'mug',bg:'#F7CACA',d:'Photo and logo mugs for gifts and corporate kits.',o:'11 oz'},
 {id:'ts',name:'T-shirts',cat:'Merch',art:'tee',bg:'#D6E2F5',d:'Printed tees for teams, events and campaigns.',o:'S – XXL'},
 {id:'id',name:'ID Cards',cat:'Merch',art:'idcard',bg:'#EBD3E7',d:'PVC ID cards and lanyards for schools, offices and events.',o:'CR80'},
 {id:'lg',name:'Logo & Branding',cat:'Design',art:'logo',bg:'#F6D9B8',d:'Logos, brand colours and print-ready artwork.',o:'Design service'},
];
const byId=id=>P.find(p=>p.id===id);

/* ---------------- poster art (SVG) ---------------- */
function art(t){
  const dots=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="${C.blue}"/><circle cx="${x+11}" cy="${y}" r="4" fill="${C.plum}"/><circle cx="${x+22}" cy="${y}" r="4" fill="${C.amber}"/><circle cx="${x+33}" cy="${y}" r="4" fill="${C.leaf}"/>`;
  const sh='filter="url(#sh)"';
  const dev="font-family=\"'Nirmala UI','Mangal',sans-serif\" font-weight=\"700\"";
  switch(t){
  case 'card':return `<rect x="40" y="38" width="120" height="70" rx="6" fill="${C.red}" transform="rotate(-8 100 73)" ${sh}/><rect x="36" y="52" width="120" height="70" rx="6" fill="#fff" ${sh}/><circle cx="60" cy="78" r="10" fill="${C.red}"/>${dots(80,74)}<rect x="56" y="98" width="70" height="5" rx="2" fill="${C.ink}"/><rect x="56" y="108" width="46" height="4" rx="2" fill="#bbb"/>`;
  case 'letter':return `<rect x="58" y="16" width="90" height="128" rx="4" fill="#fff" ${sh}/><rect x="58" y="16" width="90" height="16" fill="${C.red}"/>${dots(66,42)}${[56,66,76,86,96,106].map(y=>`<rect x="68" y="${y}" width="${y%20?60:70}" height="3" rx="1.5" fill="#ccc"/>`).join('')}<rect x="58" y="134" width="90" height="10" fill="${C.ink}"/>`;
  case 'bill':return `<rect x="62" y="22" width="84" height="116" rx="4" fill="${C.plum}" ${sh}/><rect x="56" y="18" width="84" height="116" rx="4" fill="#fff" ${sh}/><rect x="66" y="28" width="28" height="6" rx="2" fill="${C.red}"/><text x="130" y="34" font-size="9" font-family="Arial" text-anchor="end" fill="${C.ink}">No. 001</text>${[50,62,74,86,98].map(y=>`<line x1="66" x2="130" y1="${y}" y2="${y}" stroke="#ddd"/>`).join('')}<rect x="96" y="112" width="34" height="10" rx="2" fill="${C.amber}"/>`;
  case 'fold':return `<g ${sh}><polygon points="30,30 80,22 80,138 30,130" fill="${C.amber}"/><polygon points="80,22 130,30 130,130 80,138" fill="#fff"/><polygon points="130,30 176,22 176,138 130,130" fill="${C.red}"/></g><rect x="90" y="46" width="30" height="5" rx="2" fill="${C.ink}"/><rect x="90" y="58" width="30" height="3" fill="#ccc"/><rect x="90" y="66" width="24" height="3" fill="#ccc"/><circle cx="105" cy="100" r="14" fill="${C.blue}"/>`;
  case 'banner':return `<line x1="20" y1="34" x2="180" y2="34" stroke="${C.ink}" stroke-width="2"/><rect x="24" y="36" width="152" height="74" fill="${C.red}" ${sh}/><text x="100" y="72" font-family="Impact,Arial Black,sans-serif" font-size="24" fill="#fff" text-anchor="middle">GRAND SALE</text><rect x="62" y="82" width="76" height="14" rx="7" fill="${C.gold}"/><text x="100" y="92.5" font-family="Arial" font-weight="700" font-size="8.5" fill="${C.ink}" text-anchor="middle">NOW OPEN</text><line x1="30" y1="110" x2="30" y2="146" stroke="${C.ink}" stroke-width="3"/><line x1="170" y1="110" x2="170" y2="146" stroke="${C.ink}" stroke-width="3"/>`;
  case 'board':return `<rect x="20" y="30" width="160" height="46" rx="4" fill="${C.leaf}" ${sh}/><text x="100" y="61" ${dev} font-size="22" fill="#fff" text-anchor="middle">आपले दुकान</text><rect x="30" y="76" width="140" height="70" fill="#f6efe4"/><rect x="40" y="88" width="50" height="58" fill="#cfe0f5"/><rect x="104" y="88" width="56" height="58" fill="#cfe0f5"/><rect x="20" y="76" width="160" height="6" fill="${C.amber}"/>`;
  case 'standee':return `<rect x="70" y="10" width="60" height="132" rx="3" fill="#fff" ${sh}/><rect x="70" y="10" width="60" height="50" fill="${C.blue}"/><circle cx="100" cy="35" r="14" fill="${C.gold}"/><rect x="78" y="70" width="44" height="6" rx="2" fill="${C.ink}"/><rect x="78" y="82" width="34" height="4" fill="#ccc"/><rect x="78" y="112" width="44" height="18" rx="9" fill="${C.red}"/><rect x="62" y="142" width="76" height="8" rx="4" fill="${C.ink}"/>`;
  case 'vinyl':return `<rect x="22" y="56" width="140" height="62" rx="14" fill="#fff" ${sh}/><path d="M22 92h140v12a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14Z" fill="${C.plum}"/><rect x="128" y="66" width="44" height="26" rx="6" fill="#cfe0f5"/><text x="70" y="84" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="16" fill="${C.red}" text-anchor="middle">Your Brand</text><circle cx="52" cy="120" r="12" fill="${C.ink}"/><circle cx="134" cy="120" r="12" fill="${C.ink}"/>`;
  case 'invite':return `<rect x="44" y="20" width="112" height="124" rx="6" fill="${C.red}" ${sh}/><rect x="52" y="28" width="96" height="108" rx="4" fill="none" stroke="${C.gold}" stroke-width="2"/><text x="100" y="66" ${dev} font-size="16" fill="${C.gold}" text-anchor="middle">शुभ विवाह</text><circle cx="100" cy="92" r="14" fill="none" stroke="${C.gold}" stroke-width="2"/><circle cx="100" cy="92" r="6" fill="${C.gold}"/><rect x="74" y="114" width="52" height="3" fill="${C.gold}"/>`;
  case 'backdrop':return `<rect x="14" y="20" width="172" height="100" rx="4" fill="${C.plum}" ${sh}/><circle cx="40" cy="44" r="40" fill="${C.red}" opacity=".7"/><circle cx="170" cy="110" r="10" fill="${C.amber}"/><text x="100" y="74" font-family="Impact,Arial Black,sans-serif" font-size="22" fill="#fff" text-anchor="middle">WELCOME</text>${dots(83,90)}<rect x="30" y="120" width="140" height="22" fill="${C.ink}"/>`;
  case 'sticker':return `<circle cx="76" cy="72" r="40" fill="${C.gold}" ${sh}/><text x="76" y="79" font-family="Impact,Arial Black,sans-serif" font-size="18" fill="${C.ink}" text-anchor="middle">FRESH</text><rect x="104" y="70" width="70" height="52" rx="10" fill="${C.red}" transform="rotate(10 139 96)" ${sh}/><circle cx="139" cy="96" r="12" fill="#fff" transform="rotate(10 139 96)"/><path d="M40 118l14 26 10-10 14 6-10-26Z" fill="${C.blue}" ${sh}/>`;
  case 'mug':return `<path d="M135 60h12a18 18 0 0 1 0 36h-12" fill="none" stroke="#e5e5e5" stroke-width="10"/><rect x="55" y="40" width="85" height="96" rx="8" fill="#fff" ${sh}/><circle cx="97" cy="86" r="22" fill="${C.red}"/><text x="97" y="94" ${dev} font-size="20" fill="#fff" text-anchor="middle">आ</text>${dots(80,120)}`;
  case 'tee':return `<path d="M70 24l-38 20 12 26 16-8v76h80V62l16 8 12-26-38-20c-4 12-16 18-30 18s-26-6-30-18Z" fill="${C.ink}" ${sh}/><circle cx="100" cy="84" r="20" fill="${C.red}"/>${dots(84,118)}`;
  case 'idcard':return `<path d="M100 6v40" stroke="${C.red}" stroke-width="6"/><rect x="66" y="40" width="68" height="104" rx="8" fill="#fff" ${sh}/><rect x="66" y="40" width="68" height="28" rx="8" fill="${C.blue}"/><circle cx="100" cy="86" r="16" fill="${C.cream}"/><circle cx="100" cy="82" r="6" fill="${C.amber}"/><rect x="78" y="110" width="44" height="5" rx="2" fill="${C.ink}"/><rect x="84" y="120" width="32" height="4" fill="#ccc"/>`;
  case 'cal':return `<rect x="44" y="20" width="112" height="124" rx="6" fill="#fff" ${sh}/><rect x="44" y="20" width="112" height="44" rx="6" fill="${C.leaf}"/><text x="100" y="50" font-family="Impact,Arial Black,sans-serif" font-size="18" fill="#fff" text-anchor="middle">2027</text>${Array.from({length:20},(_,i)=>`<rect x="${54+(i%5)*19}" y="${74+Math.floor(i/5)*16}" width="12" height="10" rx="2" fill="${i==7?C.red:'#eee'}"/>`).join('')}`;
  case 'logo':return `<circle cx="100" cy="78" r="56" fill="${C.cream}" ${sh}/><text x="100" y="96" ${dev} font-size="52" fill="${C.red}" text-anchor="middle">आ</text>${dots(83,112)}`;
  }
}
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const svgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
/* Posters are drawn on canvas so they can use the logo fonts (Poppins + Yatra One). */
const CACHE={};
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const artSVG=t=>svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" width="800" height="640"><defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-opacity=".22"/></filter></defs>${art(t)}</svg>`);
const DOTS=[C.blue,C.plum,C.amber,C.leaf];
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
function font(g,style,weight,size,fam='Poppins'){g.font=`${style} ${weight} ${size}px ${fam}, system-ui, sans-serif`}
function fit(g,text,style,weight,max,width,fam){let s=max;do{font(g,style,weight,s,fam);s-=2}while(g.measureText(text).width>width&&s>12);return s}
function dots(g,x,y,r){DOTS.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(x+i*r*2.9,y,r,0,7);g.fill()})}
function spaced(g,text,x,y,sp){if('letterSpacing' in g){g.letterSpacing=sp+'px';g.fillText(text,x,y);g.letterSpacing='0px'}else g.fillText(text,x,y)}
function wrap(g,text,x,y,width,lh){const w=text.split(' ');let line='',yy=y;for(const word of w){const t=line?line+' '+word:word;if(g.measureText(t).width>width&&line){g.fillText(line,x,yy);line=word;yy+=lh}else line=t}g.fillText(line,x,yy);return yy}
async function makePoster(p){
  const col=COLS.find(c=>c.id===p.cat),[c,g]=cv(600,800);
  g.fillStyle=p.bg;g.fillRect(0,0,600,800);
  g.fillStyle=C.ink;g.globalAlpha=.6;font(g,'normal',600,16);spaced(g,('Aastha · '+col.title).toUpperCase(),44,66,4);g.globalAlpha=1;
  const img=await loadImg(artSVG(p.art));if(img)g.drawImage(img,30,120,540,432);
  g.fillStyle=C.ink;fit(g,p.name,'italic',800,64,520);g.fillText(p.name,44,676);
  dots(g,52,736,8);
  g.globalAlpha=.6;font(g,'normal',600,16);g.textAlign='right';spaced(g,p.o.toUpperCase(),556,742,3);g.textAlign='left';g.globalAlpha=1;
  return c.toDataURL('image/jpeg',.9);
}
async function makeColCard(col){
  const n=P.filter(p=>p.cat===col.id).length,[c,g]=cv(600,800);
  g.fillStyle='#FDEBD0';g.fillRect(0,0,600,800);
  g.strokeStyle=C.red;g.lineWidth=26;g.lineCap='round';g.beginPath();g.arc(560,880,330,Math.PI*1.08,Math.PI*1.42);g.stroke();
  dots(g,52,70,9);
  g.fillStyle=C.red;font(g,'normal',600,17);spaced(g,'COLLECTION',44,130,5);
  g.fillStyle=C.ink;let y=210;for(const w of col.title.split(' ')){fit(g,w,'italic',800,84,510);g.fillText(w,40,y);y+=86}
  g.globalAlpha=.6;font(g,'normal',600,17);spaced(g,`${n} PRINT${n>1?'S':''}`,44,y-20,4);g.globalAlpha=1;
  g.fillStyle=C.red;font(g,'italic',600,26);g.fillText(col.line,44,742);
  return c.toDataURL('image/jpeg',.9);
}
const INNER=[
  {k:'logo',go:'#/info'},
  {k:'step',n:'01',t:'Tell us',s:'What you need — size, quantity and deadline.',bg:C.blue,go:'#/quote'},
  {k:'word',go:'#/info'},
  {k:'step',n:'02',t:'We design',s:'Artwork in your colours and your language.',bg:C.plum,go:'#/quote'},
  {k:'tag',go:'#/shop'},
  {k:'step',n:'03',t:'You approve',s:'Check the proof. Nothing prints until you say so.',bg:C.amber,go:'#/quote'},
  {k:'cta',go:'#/quote'},
  {k:'step',n:'04',t:'We print',s:'Printed, finished and ready for pickup or delivery.',bg:C.leaf,go:'#/quote'},
];
async function makeInner(it){
  const [c,g]=cv(800,800);
  if(it.k==='logo'){g.fillStyle='#FDEBD0';g.fillRect(0,0,800,800);const img=await loadImg('assets/logo.png');if(img)g.drawImage(img,0,0,800,800);return c.toDataURL('image/jpeg',.9)}
  if(it.k==='step'){g.fillStyle=it.bg;g.fillRect(0,0,800,800);g.fillStyle='rgba(255,255,255,.22)';font(g,'italic',800,360);g.fillText(it.n,20,330);
    g.fillStyle='#fff';font(g,'normal',600,22);spaced(g,'HOW WE WORK',60,450,6);font(g,'italic',800,96);g.fillText(it.t,56,560);
    font(g,'normal',500,34);wrap(g,it.s,60,640,680,46)}
  if(it.k==='word'){g.fillStyle=C.red;g.fillRect(0,0,800,800);dots(g,330,170,14);g.fillStyle='#FDEBD0';font(g,'normal',400,250,"'Yatra One'");g.textAlign='center';g.fillText('आस्था',400,450);
    font(g,'italic',700,44);g.fillText('means faith.',400,560);font(g,'normal',500,28);g.globalAlpha=.85;g.fillText('Trust in every print.',400,612);g.globalAlpha=1;g.textAlign='left'}
  if(it.k==='tag'){g.fillStyle=C.ink;g.fillRect(0,0,800,800);const w=['Offset','Digital','Flex','Vinyl','Signage'];
    w.forEach((t,i)=>{g.fillStyle=i===2?C.red:'#FDEBD0';font(g,'italic',800,104);g.fillText(t,56,150+i*118)});dots(g,70,730,12)}
  if(it.k==='cta'){g.fillStyle=C.gold;g.fillRect(0,0,800,800);g.fillStyle='#fff';g.beginPath();g.arc(640,170,96,0,7);g.fill();g.fillStyle=C.gold;font(g,'italic',700,140,'Georgia');g.textAlign='center';g.fillText('&',640,218);g.textAlign='left';
    g.fillStyle=C.ink;font(g,'italic',800,92);g.fillText('Got a',56,430);g.fillText('print job?',56,530);g.fillStyle=C.red;font(g,'normal',700,40);g.fillText('Get a quote →',60,650)}
  return c.toDataURL('image/jpeg',.9);
}
function placeholder(bg){return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 4"><rect width="3" height="4" fill="${bg}"/></svg>`)}
function poster(p){return CACHE['p:'+p.id]||placeholder(p.bg)}
function colCard(c){return CACHE['c:'+c.id]||placeholder('#FDEBD0')}
async function makeAll(){
  await Promise.all([document.fonts.load('italic 800 40px Poppins'),document.fonts.load('600 16px Poppins'),document.fonts.load('500 16px Poppins'),document.fonts.load('italic 700 40px Poppins'),document.fonts.load('400 40px "Yatra One"','आस्था')]).catch(()=>{});
  await Promise.all([...P.map(async p=>CACHE['p:'+p.id]=await makePoster(p)),...COLS.map(async c=>CACHE['c:'+c.id]=await makeColCard(c)),...INNER.map(async(it,i)=>CACHE['i:'+i]=await makeInner(it))]);
}

/* ---------------- state & helpers ---------------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const html=document.documentElement;
const state={list:JSON.parse(localStorage.getItem('aastha-list')||'[]'),cat:'All'};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1800)};

function toggleItem(id){
  const i=state.list.indexOf(id),p=byId(id);
  if(i>-1){state.list.splice(i,1);toast('Removed · '+p.name)}else{state.list.push(id);toast('Added · '+p.name)}
  localStorage.setItem('aastha-list',JSON.stringify(state.list));
  renderList();renderShop();if($('#detail').classList.contains('on'))openDetail(id,true);
}
function renderList(){
  $('#count').textContent=$('#count2').textContent=state.list.length;
  const items=state.list.map(byId).filter(Boolean);
  $('#listItems').innerHTML=items.length?items.map(p=>`<div class="li"><img src="${poster(p)}" alt=""><div><b>${p.name}</b><span class="mono dim">${p.o}</span></div><button data-toggle="${p.id}" aria-label="Remove ${p.name}">×</button></div>`).join(''):'<p class="empty">Nothing saved yet.<br>Open a print and add it to your quote list.</p>';
  $('#qpills').innerHTML=items.length?items.map(p=>`<span>${p.name}<button type="button" data-toggle="${p.id}" aria-label="Remove">×</button></span>`).join(''):'<span class="mono dim" style="border:0;padding:0">Empty — <a href="#/shop" style="color:var(--red)">browse the shop</a></span>';
}
function renderShop(){
  const cats=['All',...COLS.map(c=>c.id)];
  $('#filters').innerHTML=cats.map(c=>`<button data-cat="${c}" class="${c===state.cat?'on':''}">${c==='All'?'All':COLS.find(x=>x.id===c).title}</button>`).join('');
  $('#shopGrid').innerHTML=P.filter(p=>state.cat==='All'||p.cat===state.cat).map(p=>{const on=state.list.includes(p.id);return `<article class="item">
    <div class="frame" data-detail="${p.id}"><img src="${poster(p)}" alt="${p.name}" loading="lazy">
    <button class="save ${on?'on':''}" data-toggle="${p.id}" aria-label="Save ${p.name}" aria-pressed="${on}"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4Z"/></svg></button></div>
    <h3>${p.name}</h3>
    <div class="meta"><span class="mono dim">${p.o}</span><button class="add ${on?'in':''}" data-toggle="${p.id}">${on?'In quote ✓':'Add to quote'}</button></div></article>`}).join('');
}
function renderIndexList(){
  let n=0;
  $('#indexList').innerHTML=COLS.map(c=>`<div class="grp"><h2><span class="display">${c.title}</span><span class="mono dim">${P.filter(p=>p.cat===c.id).length} prints</span></h2>
   ${P.filter(p=>p.cat===c.id).map(p=>`<button class="row" data-detail="${p.id}" data-peek="${p.id}"><span class="mono">${String(++n).padStart(2,'0')}</span><span>${p.name}</span><span class="mono cat">${p.o}</span><i>→</i></button>`).join('')}</div>`).join('');
}
function openDetail(id,keep){
  const p=byId(id),on=state.list.includes(id),col=COLS.find(c=>c.id===p.cat);
  $('#detail').innerHTML=`<div class="sheet-head"><div class="mono kicker">${col.title}</div><button class="x" data-close>×</button></div>
  <div class="detail"><div class="art"><img src="${poster(p)}" alt="${p.name}"></div>
  <div><div class="mono dim">Aastha Printing &amp; Advertising</div><h2>${p.name}</h2><p>${p.d}</p>
  <dl><dt>Size</dt><dd>${p.o}</dd><dt>Collection</dt><dd>${col.title}</dd><dt>Price</dt><dd>On quote — depends on quantity &amp; finish</dd></dl>
  <div class="actions"><button class="btn" data-toggle="${p.id}">${on?'Remove from quote':'Add to quote'}</button><a class="btn line" href="#/quote" data-close>Request quote</a></div></div></div>`;
  if(!keep)openSheet('#detail');
}

/* ---------------- sheets / palette ---------------- */
function openSheet(id){closeAll(true);$(id).classList.add('on');$(id).setAttribute('aria-hidden','false');$('#scrim').classList.add('on')}
function closeAll(silent){$$('.sheet,.palette').forEach(s=>{s.classList.remove('on');s.setAttribute('aria-hidden','true')});$('#scrim').classList.remove('on')}
let sel=0,hits=[];
function search(){
  const q=$('#q').value.trim().toLowerCase();
  const pages=[['Index','#/'],['Shop','#/shop'],['Info','#/info'],['Get a quote','#/quote']];
  hits=[...COLS.filter(c=>!q||c.title.toLowerCase().includes(q)).map(c=>({n:c.title,s:'Collection',cat:c.id})),
        ...P.filter(p=>!q||(p.name+p.cat+p.d).toLowerCase().includes(q)).map(p=>({n:p.name,s:p.cat,id:p.id})),
        ...pages.filter(([n])=>!q||n.toLowerCase().includes(q)).map(([n,h])=>({n,s:'Page',h}))];
  sel=Math.min(sel,Math.max(0,hits.length-1));
  $('#results').innerHTML=hits.length?hits.map((h,i)=>`<a href="#" data-i="${i}" class="${i===sel?'sel':''}">${h.n}<span class="mono">${h.s}</span></a>`).join(''):'<p class="empty">No matches</p>';
}
function pick(h){closeAll();if(h.cat){state.cat=h.cat;renderShop();location.hash='#/shop'}else if(h.id){openDetail(h.id)}else location.hash=h.h}

/* ---------------- 3D gallery : ring corridor walk ---------------- */
// Layout: you walk round a ring-shaped corridor. Prints hang on the outer
// wall, an inner wall closes the ring, and the camera drifts along it.
const PLACES=[];
COLS.forEach(c=>{PLACES.push({kind:'plaque',col:c});P.filter(p=>p.cat===c.id).forEach(p=>PLACES.push({kind:'print',p,col:c}))});
const NP=PLACES.length, G=2.5/12, CAM_R=9.7, OUT_R=12, IN_R=7.4, SLOTS=15;
const mod=(n,m)=>((n%m)+m)%m;
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]still/.test(location.search);

const canvas=$('#scene'), box=$('#immersive');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(62,1,.1,60);

const THEMES={
  light:{bg:'#FFF6E9',floor:'#EAD3B4',inner:'#FDF0DC',outer:'#FFFBF4',lamp:.24,pool:.06,plaque:'#FFF8EE',plaqueInk:'#141414'},
  dark:{bg:'#1A1110',floor:'#3A2621',inner:'#F2E2CA',outer:'#F7EBD8',lamp:.55,pool:.16,plaque:'#FFF8EE',plaqueInk:'#141414'},
};
const basic=o=>new THREE.MeshBasicMaterial({toneMapped:false,...o});
function radial(col){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  const gr=g.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,col);gr.addColorStop(.45,col.replace(/[\d.]+\)$/,'.45)'));gr.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));
  g.fillStyle=gr;g.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const lampTex=radial('rgba(255,241,214,1)'), poolTex=radial('rgba(255,232,194,1)');
const M={
  floor:basic({color:'#D7CFC3'}),
  outer:basic({color:'#FCFAF6',side:THREE.BackSide}),
  inner:basic({color:'#F6F2EB',side:THREE.FrontSide,transparent:true}),
  lamp:basic({map:lampTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),
  pool:basic({map:poolTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),
};
const floor=new THREE.Mesh(new THREE.RingGeometry(7.2,12.2,160),M.floor);floor.rotation.x=-Math.PI/2;scene.add(floor);
const outerWall=new THREE.Mesh(new THREE.CylinderGeometry(OUT_R,OUT_R,3.6,160,1,true),M.outer);outerWall.position.y=1.8;scene.add(outerWall);
const innerWall=new THREE.Mesh(new THREE.CylinderGeometry(IN_R,IN_R,3.6,160,1,true),M.inner);innerWall.position.y=1.8;scene.add(innerWall);
const loader=new THREE.TextureLoader();
const loadTex=url=>new Promise(res=>loader.load(url,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();res(t)},undefined,()=>res(null)));
function labelTex(lines,th){
  const c=document.createElement('canvas');c.width=400;c.height=168;const g=c.getContext('2d');
  g.fillStyle=th.plaque;g.fillRect(0,0,400,168);g.fillStyle=th.plaqueInk;
  g.fillStyle=C.red;g.fillRect(0,0,8,168);g.fillStyle=th.plaqueInk;
  g.font='600 30px Poppins, sans-serif';g.fillText(lines[0],26,50);
  g.font='italic 700 34px Poppins, sans-serif';g.fillStyle=C.red;g.fillText(lines[1],26,96);g.fillStyle=th.plaqueInk;
  g.font='600 15px Poppins, sans-serif';g.globalAlpha=.5;g.fillText(lines[2].toUpperCase(),26,140);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}

// slots: a fixed pool of 15 bays re-dressed as you walk (infinite loop)
const slots=[];
for(let s=0;s<SLOTS;s++){
  const grp=new THREE.Group();
  const art=new THREE.Mesh(new THREE.PlaneGeometry(1,1),basic({color:'#ffffff'}));art.position.z=.03;
  const shade=new THREE.Mesh(new THREE.PlaneGeometry(1,1),basic({color:'#000000',transparent:true,opacity:.07}));shade.position.z=.015;
  const label=new THREE.Mesh(new THREE.PlaneGeometry(.5,.21),basic({color:'#ffffff'}));
  const lamp=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.9),M.lamp);lamp.position.set(0,2.15,.01);
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.8),M.pool);pool.rotation.x=-Math.PI/2;pool.position.set(0,.01,1.1);
  grp.add(shade,art,label,lamp,pool);scene.add(grp);
  // facing bay on the inner wall
  const igrp=new THREE.Group();
  const iart=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),basic({color:'#ffffff'}));iart.position.set(0,1.6,.03);
  const ishade=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.35),basic({color:'#000000',transparent:true,opacity:.07}));ishade.position.set(.03,1.56,.015);
  const ilamp=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.7),M.lamp);ilamp.position.set(0,2.1,.01);
  igrp.add(ishade,iart,ilamp);scene.add(igrp);iart.userData.inner=true;
  art.userData.slot=s;slots.push({grp,art,shade,label,igrp,iart,ishade,r:null});
}
const texCache=new Map(), labelCache=new Map();
let ready=false;
async function build(){
  await Promise.all([...PLACES.map(async(pl,i)=>{texCache.set(i,await loadTex(pl.kind==='plaque'?colCard(pl.col):poster(pl.p)))}),
    ...INNER.map(async(it,i)=>{texCache.set('i'+i,await loadTex(CACHE['i:'+i]))})]);
  applyTheme();ready=true;
}
function applyTheme(){
  const th=THEMES[html.dataset.theme]||THEMES.light;
  scene.background=new THREE.Color(th.bg);scene.fog=new THREE.Fog(th.bg,8,24);
  M.floor.color.set(th.floor);M.outer.color.set(th.outer);M.inner.color.set(th.inner);
  M.lamp.opacity=th.lamp;M.pool.opacity=th.pool;
  labelCache.forEach(t=>t.dispose());labelCache.clear();
  PLACES.forEach((pl,i)=>{if(pl.kind==='print')labelCache.set(i,labelTex(['Aastha Studio',pl.p.name,pl.col.title],th))});
  slots.forEach(s=>s.r=null);
}
function dress(s,r){
  if(s.r===r)return;s.r=r;const i=mod(r,NP),pl=PLACES[i],o=r*G;
  s.grp.position.set(Math.sin(o)*(OUT_R-.03),0,Math.cos(o)*(OUT_R-.03));s.grp.rotation.y=o+Math.PI;
  s.art.material.map=texCache.get(i)||null;s.art.material.needsUpdate=true;
  let w,h,y;
  if(pl.kind==='plaque'){w=1.08;h=1.44;y=1.55;s.label.visible=false}
  else{h=1.45;w=h*.75;y=1.6;s.label.visible=true;s.label.material.map=labelCache.get(i)||null;s.label.material.needsUpdate=true;
    s.label.position.set(-w/2+.25,y-h/2-.1-.105,.03)}
  s.art.scale.set(w,h,1);s.art.position.y=y;
  s.shade.scale.set(w+.05,h+.05,1);s.shade.position.set(.03,y-.04,.015);
  s.art.userData.place=i;
  // inner wall: a panel on every other bay, facing the outer prints
  const hasInner=mod(r,2)===0;s.igrp.visible=hasInner;
  if(hasInner){const e=o+G/2,k=mod(r/2,INNER.length);
    s.igrp.position.set(Math.sin(e)*(IN_R+.03),0,Math.cos(e)*(IN_R+.03));s.igrp.rotation.y=e;
    s.iart.material.map=texCache.get('i'+k)||null;s.iart.material.needsUpdate=true;s.iart.userData.k=k}
}

// walk state
const walk={target:0,at:0,moved:0};
const intro={phase:'wait',at:0,from:0,to:0};
let focus=null,focusAt=0,hovered=null,pointer={x:0,y:0},running=false,last=0;
const V=()=>new THREE.Vector3();
const idealPos=V(),idealLook=V(),wantPos=V(),wantLook=V(),wp=V(),wd=V();let curPos=null,curLook=null;
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();

function resize(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;
  // keep a similar horizontal view on tall phone screens
  camera.fov=w/h>=1?62:Math.min(80,2*Math.atan(Math.tan(31*Math.PI/180)*1.25/(w/h))*180/Math.PI);camera.updateProjectionMatrix()}
addEventListener('resize',resize);

let currentCol=null;
function setCaption(col){
  if(col===currentCol)return;currentCol=col;const t=$('#capTitle');
  t.classList.add('fade');setTimeout(()=>{t.textContent=col.title;t.classList.remove('fade')},200);
  const l=$('#capLink');l.textContent='Enter the collection →';l.dataset.cat=col.id;l.href='#/shop';
}
function land(){$('#immersive').classList.add('landed')}

function frame(nowMs){
  if(!running)return;requestAnimationFrame(frame);
  const now=nowMs, dt=Math.min((now-(last||now))/1000,1/30);last=now;const t=now/1000;
  if(focus&&walk.moved>focusAt)focus=null;
  // intro: walk in from the middle of the ring over 5 s
  if(intro.phase==='wait'){
    if(!intro.at){intro.at=now;intro.to=walk.target;intro.from=intro.to-5}
    walk.at=intro.from;
    if(ready){intro.phase=REDUCED?'done':'run';intro.at=now;$('#veil').classList.add('gone');if(REDUCED){walk.at=walk.target=intro.to;land()}}
  }else if(intro.phase==='run'){
    if(walk.moved>intro.at){walk.target=walk.at+(walk.target-intro.to);intro.phase='done';land()}
    else{const e=Math.min(1,(now-intro.at)/5000);walk.at=intro.from+(intro.to-intro.from)*(1-(1-e)**3);if(e>=.8)land();if(e>=1){intro.phase='done';walk.target=intro.to}}
  }else{
    if(!focus&&!REDUCED)walk.target+=.0075*dt; // slow idle drift
    walk.at+=(walk.target-walk.at)*Math.min(1,2.4*dt);
  }
  const a=walk.at;
  idealPos.set(CAM_R*Math.sin(a),1.55+(REDUCED?0:.012*Math.sin(1.4*t)),CAM_R*Math.cos(a));
  const c=a+.32+.25*pointer.x;
  idealLook.set(CAM_R*Math.sin(c),1.5+.25*pointer.y,CAM_R*Math.cos(c));
  if(focus){focus.getWorldPosition(wp);focus.getWorldDirection(wd);wantPos.copy(wp).addScaledVector(wd,2.2);wantLook.copy(wp);wantLook.y-=.3}
  else{wantPos.copy(idealPos);wantLook.copy(idealLook)}
  if(!curPos){curPos=V();curLook=V()}
  if(intro.phase==='wait'){const k=CAM_R/Math.sqrt(10),off=Math.atan(3);
    curPos.set(Math.sin(a-off)*k,1.55,Math.cos(a-off)*k);curLook.set(Math.sin(c-off)*k,idealLook.y,Math.cos(c-off)*k)}
  else{const e=intro.phase==='run'?Math.min(1,(now-intro.at)/5000):1,f=Math.min(1,dt*(REDUCED?20:1+1.8*e*e));curPos.lerp(wantPos,f);curLook.lerp(wantLook,f)}
  camera.position.copy(curPos);camera.lookAt(curLook);
  const rad=Math.hypot(curPos.x,curPos.z),u=THREE.MathUtils.smoothstep(rad,7.6,9.2);
  M.inner.opacity=u;innerWall.visible=u>.01;
  // re-dress the 15 bays around the walker
  const base=Math.floor(a/G);
  for(let e=-3;e<=11;e++){const r=base+e;dress(slots[mod(r,SLOTS)],r)}
  setCaption(PLACES[mod(Math.round((a+.25)/G),NP)].col);
  const tip=hovered?(hovered===focus?(hovered.userData.inner?'Open':PLACES[hovered.userData.place].kind==='plaque'?'Open the collection':'Open the print'):'Look closer'):null;
  $('#tip').classList.toggle('on',!!tip);if(tip)$('#tip span').textContent=tip;
  box.classList.toggle('hovering',!!tip);
  renderer.render(scene,camera);
}
function startScene(){if(running)return;running=true;last=0;resize();requestAnimationFrame(frame)}
function stopScene(){running=false}

// prev / next jump by collection
function jump(dir){
  // read the bay we are at the same way the caption does (target is parked .3 before a bay)
  let r=Math.round((walk.target+.3)/G);const col=PLACES[mod(r,NP)].col;
  if(dir>0){while(PLACES[mod(r,NP)].col===col)r++}
  else{while(PLACES[mod(r,NP)].col===col)r--;const c2=PLACES[mod(r,NP)].col;while(PLACES[mod(r-1,NP)].col===c2)r--}
  walk.target=r*G-.3;walk.moved=performance.now();
}
$('#prev').onclick=()=>jump(-1);$('#next').onclick=()=>jump(1);
$('#capLink').addEventListener('click',e=>{state.cat=e.currentTarget.dataset.cat||'All';renderShop()});

// wheel
box.addEventListener('wheel',e=>{e.preventDefault();const d=e.deltaMode===1?(e.deltaY+e.deltaX)*16:e.deltaY+e.deltaX;
  walk.target+=.0009*Math.max(-120,Math.min(120,d));walk.moved=performance.now()},{passive:false});
// keys
addEventListener('keydown',e=>{if(!running||document.activeElement.matches('input,textarea,select'))return;
  if(['ArrowRight','ArrowDown','ArrowUp'].includes(e.key)){walk.target+=2*G;walk.moved=performance.now()}
  if(e.key==='ArrowLeft'){walk.target-=2*G;walk.moved=performance.now()}
  if(e.key==='Escape')focus=null});
// drag with momentum
let drag=null,dragged=false;
box.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;if(!drag){drag={id:e.pointerId,t:e.timeStamp,v:0,x:e.clientX,y:e.clientY};dragged=false}});
box.addEventListener('pointermove',e=>{
  const r=box.getBoundingClientRect();
  pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-(((e.clientY-r.top)/r.height)*2-1);
  const tip=$('#tip');tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';
  if(!drag||drag.id!==e.pointerId){hovered=raycast(e);return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,l=Math.abs(dx)>=Math.abs(dy)?dx:dy;
  if(Math.abs(l)>3){dragged=true;box.classList.add('dragging');walk.moved=performance.now()}
  walk.target-=.0022*l;
  const span=Math.max(1,e.timeStamp-drag.t);drag.v=.6*drag.v+l/span*.4;drag.t=e.timeStamp;drag.x=e.clientX;drag.y=e.clientY;
  hovered=null;
});
box.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;box.classList.remove('dragging');
  if(dragged){if(e.timeStamp-d.t<=80){walk.target-=220*Math.max(-3,Math.min(3,d.v))*.0022;walk.moved=performance.now()}return}
  const hit=raycast(e);
  if(!hit){focus=null;return}
  if(focus!==hit){focus=hit;focusAt=performance.now();return} // first click: walk up to it
  if(hit.userData.inner){location.hash=INNER[hit.userData.k].go;return}
  const pl=PLACES[hit.userData.place];                         // second click: open it
  if(pl.kind==='print')openDetail(pl.p.id);else{state.cat=pl.col.id;renderShop();location.hash='#/shop'}
});
box.addEventListener('pointercancel',()=>{drag=null});
box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')drag=null;hovered=null;pointer.x=pointer.y=0});
function raycast(e){const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
  ray.setFromCamera(ndc,camera);const h=ray.intersectObjects(slots.flatMap(s=>s.igrp.visible?[s.art,s.iart]:[s.art]))[0];return h?h.object:null}

/* ---------------- router & wiring ---------------- */
function route(){
  const r=location.hash.replace(/^#\/?/,'');const v=['','shop','info','quote'].includes(r)?r:'';
  $$('.view').forEach(x=>x.classList.toggle('on',x.dataset.view===v));
  $$('.nav a').forEach(a=>a.dataset.route===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.body.classList.toggle('on-index',v==='');
  $('#nav').classList.remove('open');scrollTo(0,0);
  (v===''&&html.dataset.view==='gallery')?startScene():stopScene();
}
addEventListener('hashchange',route);

function setView(v){html.dataset.view=v;localStorage.setItem('aastha-view',v);route()}
document.addEventListener('click',e=>{
  const T=s=>e.target.closest(s);let el;
  if(el=T('[data-toggle]')){e.preventDefault();e.stopPropagation();toggleItem(el.dataset.toggle);return}
  if(el=T('[data-detail]')){openDetail(el.dataset.detail);return}
  if(el=T('[data-open]')){e.preventDefault();el.dataset.open==='palette'?openPalette():openSheet('#'+el.dataset.open);return}
  if(el=T('[data-close]')){closeAll()}
  if(el=T('[data-cat]')){state.cat=el.dataset.cat;renderShop()}
  if(el=T('[data-goto]')){state.cat=el.dataset.goto;renderShop()}
  if(el=T('.switch button')){setView(el.dataset.v)}
});
$('#scrim').onclick=()=>closeAll();
$('#burger').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$('#themeBtn').onclick=()=>{html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';localStorage.setItem('aastha-theme',html.dataset.theme);applyTheme()};

function openPalette(){openSheet('#palette');$('#q').value='';sel=0;search();setTimeout(()=>$('#q').focus(),40)}
$('#q').addEventListener('input',()=>{sel=0;search()});
$('#results').addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();pick(hits[+a.dataset.i])}});
addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette();return}
  if(e.key==='Escape')closeAll();
  if($('#palette').classList.contains('on')){
    if(e.key==='ArrowDown'){sel=Math.min(sel+1,hits.length-1);search();e.preventDefault()}
    if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);search();e.preventDefault()}
    if(e.key==='Enter'&&hits[sel]){e.preventDefault();pick(hits[sel])}
  }
});

// list-view hover peek
const peek=$('#peek');
$('#indexList').addEventListener('pointermove',e=>{const r=e.target.closest('[data-peek]');
  if(!r){peek.classList.remove('on');return}
  if(peek.dataset.id!==r.dataset.peek){peek.dataset.id=r.dataset.peek;peek.innerHTML=`<img src="${poster(byId(r.dataset.peek))}" alt="">`}
  peek.style.left=e.clientX+'px';peek.style.top=e.clientY+'px';peek.classList.add('on')});
$('#indexList').addEventListener('pointerleave',()=>peek.classList.remove('on'));

// info page
const who=['Shops & showrooms','Schools & colleges','Clinics & hospitals','Weddings','Restaurants','Startups','Events & rallies','Builders & real estate'];
$('#reelTrack').innerHTML=[...who,...who].map(w=>`<span>${w}</span>`).join('');
$('#pauseReel').onclick=e=>{const p=$('#reel').classList.toggle('paused');e.currentTarget.textContent=p?'Play the reel':'Pause the reel'};
const renderTurn=()=>$('#turn').innerHTML=['sb','wc','vc','fx','ts','lg','ev'].map(id=>{const p=byId(id);return `<figure><img src="${poster(p)}" alt="${p.name}"><figcaption>${p.name} <span class="mono dim">· sample</span></figcaption></figure>`}).join('');
(()=>{const el=$('#turn');let d=null;
  el.addEventListener('pointerdown',e=>{d={x:e.clientX,s:el.scrollLeft};el.classList.add('drag')});
  addEventListener('pointermove',e=>{if(d)el.scrollLeft=d.s-(e.clientX-d.x)});
  addEventListener('pointerup',()=>{d=null;el.classList.remove('drag')});
  el.addEventListener('scroll',()=>{const c=el.getBoundingClientRect();[...el.children].forEach(f=>{const r=f.getBoundingClientRect();const o=((r.left+r.width/2)-(c.left+c.width/2))/c.width;f.style.transform=`perspective(900px) rotateY(${o*-18}deg) scale(${1-Math.abs(o)*.08})`})});
})();

$('#qproduct').innerHTML+=P.map(p=>`<option>${p.name}</option>`).join('');
$('#qform').addEventListener('submit',e=>{e.preventDefault();$('#qok').style.display='block';toast('Request ready')});
$('#yr').textContent=new Date().getFullYear();

renderShop();renderList();renderIndexList();route();
makeAll().then(()=>{renderShop();renderList();renderIndexList();renderTurn();build()});
