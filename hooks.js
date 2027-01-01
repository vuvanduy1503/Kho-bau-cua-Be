(()=>{
const g=location.pathname.split('/').slice(-2)[0];
if(g=='toan'){const o=end;let last;end=()=>{if(last!==G){last=G;Kho.pay(G.right,G.L.length,G.name,!G.z)}return o()}}
else if(g=='phien-am'){const o=finishGame;finishGame=function(){o();Kho.pay(window.OK||0,selectedPack,localStorage.getItem(STORAGE_NAME))}}
else if(g=='ngay-thang'){const o=saveScore;saveScore=function(){o();Kho.pay(Math.round(score/20),packSize,playerName,packSize>=24)}}
else{let paid;const next0=next;
next=()=>{if(i+1>=list.length&&paid!==list){paid=list;Kho.pay(right,list.length,name)}return next0()}}
})();
