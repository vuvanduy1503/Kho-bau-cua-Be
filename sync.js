(()=>{
const G=window.GAME, id=x=>document.getElementById(x);
const box=document.createElement('div');
box.style.cssText='max-width:620px;margin:16px auto;padding:12px;text-align:center;background:#fff;color:#14365c;border:3px solid #14365c;border-radius:18px';
box.innerHTML='<a href="../index.html">🏠 Trang chính</a> <button type="button">🌐 Xếp hạng chung</button> <button type="button">📜 Lịch sử của tôi</button><div></div>';
document.body.append(box);
const [bx,hx]=box.querySelectorAll('button'), out=box.querySelector('div');
const game=id(G==='pa'?'screen-game':'game');
const screens=[game,id('screen-warmup')].filter(Boolean);
const upd=()=>{box.hidden=screens.some(e=>!e.classList.contains('hidden'));if(box.hidden)out.textContent=''};
screens.forEach(e=>new MutationObserver(upd).observe(e,{attributes:true,attributeFilter:['class']}));
const say=t=>{const p=document.createElement('p');p.textContent=t;out.append(p)};
if(!window.firebase){bx.hidden=hx.hidden=true;return}
firebase.initializeApp(FIREBASE_CONFIG);
const auth=firebase.auth(), plays=firebase.firestore().collection('plays');
const need=()=>{if(auth.currentUser)return false;out.textContent='';say('Đăng nhập Gmail ở Trang chính để dùng mục này.');return true};
const best=a=>a.sort((x,y)=>y.score-x.score||x.id-y.id);
async function board(){if(need())return;out.textContent='⏳ Đang tải...';
try{const all=(await plays.where('w','==',G).get()).docs.map(d=>d.data());out.textContent='';
const packs=[...new Set(all.map(x=>x.n))].sort((a,b)=>a-b);
for(const n of packs){say('🏆 Gói '+n+' câu');best(all.filter(x=>x.n===n&&x.score>0)).slice(0,10).forEach((x,i)=>say(`${i+1}. ${x.name}: ${x.score} điểm`))}
if(!packs.length)say('Chưa có ai trong bảng.')}catch(e){out.textContent='Không tải được bảng xếp hạng.'}}
async function mine(){if(need())return;out.textContent='⏳ Đang tải...';
try{const a=(await plays.where('uid','==',auth.currentUser.uid).get()).docs.map(d=>d.data()).filter(x=>x.w===G).sort((x,y)=>y.id-x.id).slice(0,50);out.textContent='';
a.forEach(x=>say(`${x.date}: ${x.name}, ${x.score} điểm, gói ${x.n} câu`));if(!a.length)say('Chưa có lượt chơi nào.')}catch(e){out.textContent='Không tải được lịch sử.'}}
bx.onclick=board;hx.onclick=mine;
async function send(name,score,n){const u=auth.currentUser;if(!u)return;
try{await plays.add({uid:u.uid,name:String(name).slice(0,30),score,n,z:n,w:G,sec:0,id:Date.now(),date:new Date().toLocaleString('vi-VN')});await board()}
catch(e){out.textContent='⚠️ Chưa lưu được kết quả lên mạng.'}}
if(G==='pa'){const old=finishGame;finishGame=function(){old();send(localStorage.getItem(STORAGE_NAME)||'Bé Ngoan',score,selectedPack)}}
else{const old=saveScore;saveScore=function(){old();send(playerName,score,packSize)}}
})();
