(()=>{
const F=window.firebase&&typeof FIREBASE_CONFIG!=='undefined';
if(F&&!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);
const blank=()=>({d:0,own:[],ch:'',worn:{},name:'',friends:[]});
const local=()=>{try{return{...blank(),...JSON.parse(localStorage.kho_vi||'{}')}}catch(e){return blank()}};
const keep=w=>{try{localStorage.kho_vi=JSON.stringify(w)}catch(e){}};
let err='',user=null,db=null,ready=Promise.resolve();
if(F){db=firebase.firestore().collection('profiles');
ready=new Promise(res=>firebase.auth().onAuthStateChanged(async u=>{user=u;
err='';if(u)try{await firebase.firestore().runTransaction(async t=>{const ref=db.doc(u.uid),s=await t.get(ref),g=local(),x=s.exists?{...blank(),...s.data()}:blank();
if(s.exists&&!g.d&&!g.own.length)return;x.d+=g.d;x.own=[...new Set([...x.own,...g.own])];x.ch=x.ch||g.ch;x.name=x.name||g.name;x.worn={...g.worn,...x.worn};t.set(ref,x)});localStorage.removeItem('kho_vi')}catch(e){err=e.code||e.message}
res();window.onWallet&&window.onWallet()}))}
async function read(){await ready;const w=!user?local():{...blank(),...(await db.doc(user.uid).get()).data()};if(w.own.some(i=>OLD.test(i))){await change(migrate);return read()}return w}
async function change(fn){await ready;if(!user){const w=local(),r=fn(w);keep(w);return r}
return firebase.firestore().runTransaction(async t=>{const ref=db.doc(user.uid),w={...blank(),...(await t.get(ref)).data()},r=fn(w);t.set(ref,w);return r})}
function toast(s){const e=document.createElement('div');e.textContent=s;e.style.cssText='position:fixed;z-index:999;left:50%;bottom:20px;transform:translateX(-50%);background:#14365c;color:#fff;font:700 20px system-ui;padding:12px 20px;border-radius:16px;text-align:center;width:max-content;max-width:90%';document.body.append(e);setTimeout(()=>e.remove(),5000)}
/* gói câu: [tối đa, mỗi câu sai trừ, ít nhất] */
function reward(right,n,full){if(right<=0)return 0;const[M,s,m]=full||n>=20?[20,5,5]:n<=5?[5,1,1]:n<=10?[10,3,1]:[15,5,5];return Math.max(m,M-(n-right)*s)}
async function pay(right,n,name,full){const k=reward(right,n,full);try{const total=await change(w=>{w.d+=k;if(!w.name&&name)w.name=String(name).slice(0,30);return w.d});win(k,total)}catch(e){const x=local();x.d+=k;keep(x);toast('⚠️ Chưa lưu được lên mạng ('+(e.code||'lỗi')+'). Kim cương đang giữ tạm trên máy này.')}}
/* bảng báo kim cương trên màn hình chiến thắng */
function win(k,total){const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;z-index:998;background:#0008;display:flex;align-items:center;justify-content:center;font:700 22px system-ui;text-align:center';
e.innerHTML=`<div style="background:#fff;color:#14365c;border:5px solid #ffd43b;border-radius:28px;padding:22px;width:min(320px,86%)"><div style="font-size:80px">${k?'💎':'💪'}</div><div>${k?`Bé đạt được<br><span style="font-size:48px">+${k}</span><br>kim cương!`:'Lượt này chưa có kim cương, cố lên nhé!'}</div><p>Tổng cộng: ${total} 💎</p><button type="button" style="font:inherit;background:#ffd43b;border:3px solid #14365c;border-radius:14px;padding:10px 24px">OK</button></div>`;
e.querySelector('button').onclick=()=>e.remove();document.body.append(e)}
const price=id=>({c:20,h:20,t:20,b:20,s:20,d:40,g:300}[id[0]]||(id<'w3'?200:id=='w3'?100:300));
const POS={"h20":[52,4,196,106],"h21":[75,6,150,123],"h22":[43,-30,214,169],"h23":[81,8,138,120],"h24":[109,16,82,50],"h25":[52,-14,196,108],"h26":[77,-6,146,83],"h27":[70,6,160,99],"h28":[75,6,150,96],"h29":[40,-32,220,140],"h30":[77,18,146,93],"h31":[65,-22,170,110],"h32":[58,-2,184,126],"h33":[65,10,170,107],"h34":[104,18,92,60],"t20":[64,188,172,158],"t21":[63,190,174,154],"t22":[62,190,176,157],"t23":[64,190,172,156],"t24":[65,190,170,138],"b20":[87,304,126,102],"b21":[93,307,114,83],"b22":[88,304,124,232],"b23":[78,304,144,110],"b24":[94,304,112,228],"d20":[67,190,166,208],"d21":[59,190,182,224],"d22":[59,190,182,220],"d23":[63,190,174,230],"d24":[61,190,178,310],"d25":[60,188,180,334],"d26":[60,190,180,238],"d27":[60,190,180,226],"d28":[59,190,182,244],"d29":[59,190,182,240],"s20":[105,511,90,60],"s21":[105,491,90,80],"s22":[105,483,90,88],"s23":[105,481,90,90],"s24":[105,488,90,82],"s25":[105,491,90,80],"s26":[105,471,90,100],"s27":[105,494,90,77],"s28":[105,490,90,81],"s29":[105,503,90,68],"s30":[105,529,90,42],"s31":[105,492,90,79],"s32":[105,495,90,76],"s33":[105,490,90,81],"s34":[105,496,90,75]};
function figure(w,tap){const n=w.ch;if(!n)return'';
const img=(id,x,y,a,b,fit='none')=>`<image href="av/${id}.png" x="${x}" y="${y}" width="${a}" height="${b}" preserveAspectRatio="${fit}" ${tap?`data-off="${id[0]}" style="cursor:pointer"`:''}/>`;
const o=w.worn,wear=g=>POS[o[g]]?img(o[g],...POS[o[g]]):'',body=`<image href="av/${n}.png" x="38" y="0" width="224" height="567"/>`;
return`<svg viewBox="-45 -40 390 615" style="width:100%;max-width:330px">${o.w?img(o.w,-45,165,390,250,'xMidYMid meet'):''}${body}
${wear('s')}${wear('b')}${wear('t')}${wear('d')}
<svg x="38" y="0" width="224" height="188" viewBox="0 0 224 188">${body.replace('x="38"','x="0"')}</svg>${wear('h')}
${o.g?img(o.g,206,160,72,330,'xMidYMid meet')+`<svg x="222" y="338" width="38" height="36" viewBox="222 338 38 36" style="pointer-events:none">${body}</svg>`:''}</svg>`}
/* đổi đồ cũ: xóa và hoàn lại kim cương */
const OLD=/^[htbds]\d$/;
function migrate(x){x.own=x.own.filter(i=>{if(!OLD.test(i))return true;x.d+=price(i);return false});for(const g in x.worn)if(OLD.test(x.worn[g]))delete x.worn[g]}
window.Kho={status:()=>!user?'📱 Chưa đăng nhập: kim cương chỉ lưu trên máy này.':err?'⚠️ Chưa lưu được lên mạng: '+err:'☁️ Đang lưu trên mạng: '+user.email,read,change,pay,price,figure,user:()=>user,db:()=>db,toast};
})();
