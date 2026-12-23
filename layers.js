/* বিষয়ভিত্তিক স্তর (অবস্থান ও রেখা আনুমানিক) */
(function(){
const P=s=>s.split('|').map(r=>{const[n,x,y,i]=r.split(',');return{n,p:[+x,+y],i}});
const L={
'🌊 নদী':['#0033cc',P('নীল,31,27,ভূমধ্যসাগরে পড়েছে|আমাজন,-60,-3,আটলান্টিকে পড়েছে|ইয়াংসি,112,30,চীনের দীর্ঘতম|হোয়াংহো,110,37,চীনের দুঃখ|মিসিসিপি,-90,35,মেক্সিকো উপসাগরে|কঙ্গো,21,1,আফ্রিকার ২য় দীর্ঘ|ভলগা,47,49,ইউরোপের দীর্ঘতম|দানিয়ুব,19,47,কৃষ্ণ সাগরে|গঙ্গা,82,26,বাংলাদেশে পদ্মা|ব্রহ্মপুত্র,93,27,তিব্বতে সাংপো|সিন্ধু,69,27,আরব সাগরে|মেকং,105,15,দক্ষিণ চীন সাগরে')],
'⚓ প্রণালী':['#ffd54f',P('জিব্রাল্টার,-5.6,36,ভূমধ্যসাগর–আটলান্টিক; স্পেন–মরক্কো|হরমুজ,56.4,26.6,পারস্য–ওমান উপসাগর|মালাক্কা,101,2.5,আন্দামান–দক্ষিণ চীন সাগর|বাব-এল-মান্দেব,43.4,12.6,লোহিত–এডেন উপসাগর|বসফরাস,29,41.1,কৃষ্ণ–মর্মর সাগর|দার্দানেলিস,26.4,40.2,মর্মর–ইজিয়ান|বেরিং,-169,66,এশিয়া–আমেরিকা|পক,79.6,9.8,ভারত–শ্রীলঙ্কা|ডোভার,1.4,51,ব্রিটেন–ফ্রান্স|ম্যাগেলান,-70.9,-53.5,আটলান্টিক–প্রশান্ত|সুন্দা,105.8,-6,জাভা–সুমাত্রা|তাইওয়ান,119.5,24.5,চীন–তাইওয়ান')],
'➖ সীমান্তরেখা':['#ff8a65',[
['র‍্যাডক্লিফ লাইন','ভারত–পাকিস্তান ও ভারত–বাংলাদেশ (রেখায় শুধু পশ্চিম অংশ)',[[68.5,24],[71,28],[74.6,31],[74.5,32.8]]],
['ডুরান্ড লাইন','পাকিস্তান–আফগানিস্তান',[[61,29.8],[66.5,31],[70,34],[74.5,37]]],
['ম্যাকমোহন লাইন','ভারত–চীন',[[92,27.8],[95,29],[97.3,28.2]]],
['৩৮° অক্ষরেখা','উত্তর–দক্ষিণ কোরিয়া',[[124.5,38],[129,38]]],
['৪৯° অক্ষরেখা','যুক্তরাষ্ট্র–কানাডা',[[-123,49],[-109,49],[-95,49]]],
['১৭° অক্ষরেখা','সাবেক উত্তর–দক্ষিণ ভিয়েতনাম',[[105.5,17],[108,17]]],
['ওডার–নিস লাইন','জার্মানি–পোল্যান্ড',[[15,51],[14.6,52.5],[14.2,53.9]]],
['২৪° অক্ষরেখা','পাকিস্তানের দাবিকৃত কচ্ছ সীমা',[[68,24],[71,24]]]
].map(([n,i,pts])=>({n,i,pts,p:pts[pts.length>>1]}))],
'⛏️ খনিজ':['#ce93d8',P('সৌদি তেল (গাওয়ার),49.3,25.5,বৃহত্তম স্থলভাগের তেলক্ষেত্র|ভেনেজুয়েলা তেল,-64,8.5,সর্বাধিক প্রমাণিত মজুদ|কাতার গ্যাস,52,26.5,নর্থ ফিল্ড|দক্ষিণ আফ্রিকা প্লাটিনাম,27.5,-25.5,শীর্ষ উৎপাদক|কঙ্গো কোবাল্ট,26,-10.7,শীর্ষ উৎপাদক|চিলি তামা,-69,-23,শীর্ষ উৎপাদক|অস্ট্রেলিয়া লোহা,118,-22.5,শীর্ষ উৎপাদক|চীন বিরল মৃত্তিকা,110,41.8,বায়ান ওবো|বতসোয়ানা হীরা,25,-21.5,বড় উৎপাদক|কাজাখস্তান ইউরেনিয়াম,68,45,শীর্ষ উৎপাদক|বড়পুকুরিয়া কয়লা,89,25.5,বাংলাদেশ; দিনাজপুর')],
'⚠️ বিরোধপূর্ণ':['#ef5350',P('কাশ্মীর,75.5,34.3,ভারত–পাকিস্তান|আকসাই চিন,79,35,চীন–ভারত|অরুণাচল,94.5,28,ভারত–চীন|ক্রিমিয়া,34,45,ইউক্রেন–রাশিয়া|গোলান মালভূমি,35.8,33,সিরিয়া–ইসরায়েল|ফিলিস্তিন (পশ্চিম তীর ও গাজা),35.2,31.8,ফিলিস্তিন–ইসরায়েল|পশ্চিম সাহারা,-13,24,মরক্কো–সাহরাউই|স্প্রাটলি,114,10,চীন–ভিয়েতনাম–ফিলিপাইন ও অন্যান্য|সেনকাকু,123.5,25.8,জাপান–চীন|কুরিল,147,45,রাশিয়া–জাপান|ফকল্যান্ড,-59,-51.7,যুক্তরাজ্য–আর্জেন্টিনা|এসেকুইবো,-59.5,6,গায়ানা–ভেনেজুয়েলা|আবেই,28.4,9.6,সুদান–দক্ষিণ সুদান')]};
const R={"নীল": "31.3,31.4 31.2,30 31,28 32.7,26 32.9,24 31.5,21 30.5,19 33.9,18 32.5,15.6 31.7,9.5 31.5,4 33,1", "আমাজন": "-50,-0.5 -55,-2 -60,-3.2 -65,-3 -70,-4 -73.5,-4.5 -74,-9", "ইয়াংসি": "121.8,31.5 118.8,32 114,30.5 111,30.5 106.5,29.5 101,26.5 99,29 94,34", "হোয়াংহো": "119,37.7 113.5,35 110.3,34.7 110.5,40 106.5,39 103.8,36 100,35 96,35", "মিসিসিপি": "-89.2,29.2 -91.3,31.5 -90,35 -89.2,37 -90.2,38.7 -91.5,43 -95,47.2", "কঙ্গো": "12.4,-6 15.3,-4.3 18,-0.5 22,2 25.2,0.5 26,-4 27,-9", "ভলগা": "47.8,46 46,47.5 44.5,48.7 46,51.5 50,53.3 49,55.8 44,56.3 38,58 32.5,57", "দানিয়ুব": "29.6,45.2 28,45.3 25,43.7 22.5,44.5 20.5,44.8 19,47.5 16.4,48.2 12,49 8.5,48", "গঙ্গা": "90.6,23.3 89,24.1 88,24.8 85,25.6 82,25.4 80,27 78,30 79,31", "ব্রহ্মপুত্র": "89.8,23.8 89.7,25.5 90,26.2 93,26.8 95.3,28 94.8,29.3 91,29.3 85,29.3 82,30.3", "সিন্ধু": "67.5,24 68,27 71,30 72,34 75,35.5 79,33.5 81.5,31.3", "মেকং": "106.5,10 105,11.6 105.8,15 104.7,17.5 102,18 100.5,20.3 100,25 97,31"};
L['🌊 নদী'][1].forEach(o=>{o.pts=R[o.n].split(' ').map(a=>a.split(',').map(Number))});
const C=s=>s.split(' ');
const B={'🤝 সার্ক (৮)':['#ff7043',C('AF BD BT IN MV NP PK LK'),''],
'🤝 আসিয়ান (১১)':['#8e24aa',C('BN KH ID LA MY MM PH SG TH VN TL'),''],
'🤝 ন্যাটো (৩২)':['#1e3a8a',C('US CA GB FR DE IT ES PT NL BE LU DK NO IS GR TR PL CZ HU SK SI HR RO BG EE LV LT AL ME MK FI SE'),''],
'🤝 ব্রিকস (১০ + সৌদি)':['#2e7d32',C('BR RU IN CN ZA EG ET IR AE ID'),'SA']};
const NM=new Intl.DisplayNames(['bn'],{type:'region'});
function paint(){const b=B[cur];M.meshes.forEach(m=>{const id=m.userData.id,col=b&&(b[1].includes(id)?b[0]:b[2]===id?'#f9a825':null);
  const u=m.userData;if((u.hl||'')===(col||'')||!u.base)return;if(!u.orig)u.orig=u.base.clone();
  col?u.base.set(col):u.base.copy(u.orig);m.material.color.copy(u.base);
  m.userData.hl=col||'';dispatchEvent(new Event('input'))})}
const make=(t,css,par)=>{const e=document.createElement(t);e.style.cssText=css;if(par)par.appendChild(e);return e};
const stage=document.getElementById('stage'),NS='http://www.w3.org/2000/svg';
const wrap=make('div','position:absolute;inset:0;pointer-events:none;z-index:1');stage.after(wrap);
const menu=make('div','display:none;position:fixed;right:8px;top:8px;z-index:60;flex-direction:column;gap:4px;background:#08233af2;padding:8px;border-radius:14px;max-height:calc(100vh - 32px);overflow:auto',document.body);
let cur=null,last='';
const info=(h,t)=>{const i=document.getElementById('info');i.classList.remove('off');i.textContent='';make('b','',i).textContent=h;make('div','white-space:pre-line',i).textContent=t};
function choose(k){menu.style.display='none';cur=k;last='';wrap.textContent='';if(B[k])info(k,B[k][1].map(c=>NM.of(c)).join(', ')+(B[k][2]?'\nহলুদ: সৌদি আরব — তালিকায় আছে, তবে যোগদান নিশ্চিত করা নিয়ে অস্পষ্টতা আছে।':'')+'\n(খুব ছোট দেশ ম্যাপে চোখে নাও পড়তে পারে।)');else if(k)info(k+' (অবস্থান আনুমানিক)',L[k][1].map(o=>'• '+o.n+' — '+o.i).join('\n'))}
[...Object.keys(L),...Object.keys(B),'✕ স্তর বন্ধ'].forEach(k=>{const b=make('button','text-align:left',menu);b.textContent=k;b.onclick=()=>choose(L[k]||B[k]?k:null)});
const open=make('button','',document.getElementById('side'));open.textContent='🗂️';open.setAttribute('aria-label','বিষয়ভিত্তিক স্তর');open.onclick=()=>menu.style.display=menu.style.display==='none'?'flex':'none';
const M=window.MAPX,cam=M.cam,at=ll=>{const v=M.v3(ll,2).project(cam);return{x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2,ok:v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1}};
function draw(){requestAnimationFrame(draw);paint();if(!cur||window.quizOn){if(wrap.firstChild){wrap.textContent='';last=''}return}
  const key=[...cam.matrixWorld.elements,M.view.world,M.view.c,innerWidth,innerHeight].join();if(key===last)return;last=key;wrap.textContent='';
  if(B[cur]){document.getElementById('labels').style.opacity='';return}
  const[color,list]=L[cur],used=[],svg=document.createElementNS(NS,'svg');svg.setAttribute('width','100%');svg.setAttribute('height','100%');wrap.append(svg);
  list.forEach(o=>{if(o.pts){let d='',prev;o.pts.forEach((a,j)=>{const b=o.pts[j+1]||a;for(let s=0;s<8;s++){const q=at([a[0]+(b[0]-a[0])*s/8,a[1]+(b[1]-a[1])*s/8]);d+=(prev&&q.ok&&Math.hypot(q.x-prev.x,q.y-prev.y)<innerWidth/3?'L':'M')+q.x+' '+q.y;prev=q.ok?q:null}});
      const l=document.createElementNS(NS,'path');l.setAttribute('d',d);l.setAttribute('fill','none');l.setAttribute('stroke',color);l.setAttribute('stroke-width','3');svg.append(l)}
    const q=at(o.pts&&R[o.n]?o.pts[o.pts.length>>1]:o.p);if(!q.ok)return;
    const dot=make('button',`position:absolute;left:${q.x-(o.pts?3:7)}px;top:${q.y-(o.pts?3:7)}px;width:${o.pts?6:14}px;height:${o.pts?6:14}px;min-height:0;min-width:0;padding:0;border-radius:50%;border:${o.pts?1:2}px solid #fff;background:${color};pointer-events:auto`,wrap);dot.setAttribute('aria-label',o.n);dot.onclick=()=>info(o.n,o.i);
    if(!used.some(u=>Math.abs(u.x-q.x)<70&&Math.abs(u.y-q.y)<16)){used.push(q);make('span',`position:absolute;left:${q.x+9}px;top:${q.y-9}px;font-size:11px;font-weight:700;white-space:nowrap;text-shadow:0 0 3px #000,0 0 3px #000`,wrap).textContent=o.n}});
  document.getElementById('labels').style.opacity='.25'}
const reset=choose;choose=k=>{reset(k);document.getElementById('labels').style.opacity=''};
draw();
})();
