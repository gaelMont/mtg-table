// Primal Adversary : payer {1}{G} N fois ; N marqueurs +1/+1, puis jusqu'à N terres ciblées deviennent des Loups 3/3 avec célérité, toujours des terres (613).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const L=[];for(let i=0;i<6;i++)L.push(await h.add('Forest','battlefield','p1'));
  const ta=await h.add('Primal Adversary','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${ta}');const ab=p.card.abilities.find(a=>a.kind==='triggered');S.pending.push({uid:'t'+(S.nextId++),srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:clone(ab),ev:{},src:srcOfObj(compute(S).X.objs[p.uid]),sel:[],remembered:[]});pushPending();0`);
  h.js(`resolveTop();0`);
  let q=0;while(h.js(`!!pick`)&&q++<5)h.js(`answer("2")`);
  if(h.js(`S.pending.length`)){h.log('max cibles',h.js(`pendMax(S.pending[0])`));
    for(const u of L.slice(0,2))h.js(`const t=S.pending[0];if(t.sel.length<pendMax(t))t.sel.push('${u}');0`);
    h.js(`pushPending();0`);}
  if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
  h.js(`render();0`);
  const d=(u)=>h.js(`(()=>{const o=R.X.objs['${u}'];return o.types.join('/')+' '+(o.sub||[]).join('/')+' '+o.p+'/'+o.t+(hasKw(o,'Haste')?' haste':'')})()`);
  h.log('marqueurs',h.js(`(S.perms.find(x=>x.uid==='${ta}').counters['+1/+1']||0)`));
  h.log('terre 1 :',d(L[0]));h.log('terre 2 :',d(L[1]));h.log('terre 3 :',d(L[2]));
};
