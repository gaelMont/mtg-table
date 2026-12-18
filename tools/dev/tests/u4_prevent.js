// Mots-clés Forge « Prevent all damage that would be dealt to/by CARDNAME. » accordés par un sort : prévention 615.1.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Hill Giant','battlefield','p2');
  const cast=(name,tg,fix)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});${fix||''}const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const hit=(s,t,n)=>h.js(`(()=>{const X=compute(S).X;const r=dealDmg(X.objs['${s}'],'${t}',${n},false,X);const o=S.perms.find(p=>p.uid==='${t}');return r.slice(0,70)+' | dégâts '+(o?(o.damage||0):'-')})()`);
  const reset=()=>h.js(`S.perms.forEach(p=>{p.damage=0});S.stack=[];0`);
  h.log('avant : Géant frappe Ours',await hit(b,a,2));reset();
  await h.add('Leap of Faith','hand','p1');cast('Leap of Faith',[a]);
  h.log('Leap of Faith sur Ours : Géant frappe Ours',await hit(b,a,2));reset();
  const a2=await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Leap of Faith','hand','p1');
  cast('Leap of Faith',[b],`e.card=clone(e.card);e.card.spell.parts[1].ability={kind:'keyword',name:'Prevent all damage that would be dealt by CARDNAME.'};registerCard(e.card);`);
  h.log('mot-clé « par » sur Géant : Géant frappe Ours neuf',await hit(b,a2,2));
  h.log('Ours frappe Géant (non prévenu)',await hit(a,b,1));
};
