// 122.8 : étourdissement, bouclier (destruction et blessures), ajustement manuel émettent le même événement de retrait
module.exports=async(W,h)=>{
  const u=await h.add('Grizzly Bears'),p=`S.perms.find(p=>p.uid==='${u}')`;
  h.js(`window.__seen=[];const e0=emit;emit=function(ev,X){if(ev.type==='countersRemoved')__seen.push(ev.kind+':'+ev.n);return e0(ev,X)}`);
  h.js(`const p=${p};p.counters.stun=1;p.tapped=true;stunBlock(p)`);
  h.js(`const p=${p};p.counters.shield=2;const X=compute(S).X;dealDmg(X.objs['${u}'],'${u}',1,false,X)`);
  h.js(`const p=${p};p.counters.time=3;render();const b=document.createElement('button');b.dataset.act='ctr';b.dataset.u='${u}';b.dataset.k='time';b.dataset.d='-1';document.body.appendChild(b);b.click()`);
  h.log('retraits :',h.js(`__seen.join(' ')`));
  const c=await h.add('Chandra, Fire Artisan');
  h.js(`const p=S.perms.find(p=>p.uid==='${c}');p.counters.loyalty=5;render();const b=document.createElement('button');b.dataset.act='ctr';b.dataset.u='${c}';b.dataset.k='loyalty';b.dataset.d='-1';document.body.appendChild(b);b.click()`);
  h.log('Chandra (ajustement manuel) :',h.js(`__seen.slice(-1)[0]+' ; déclenchements '+(S.pending.filter(t=>t.srcName==='Chandra, Fire Artisan').length+S.stack.filter(t=>/Chandra/.test(t.name||t.srcName||'')).length)`));
};
