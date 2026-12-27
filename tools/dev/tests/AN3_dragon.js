// Dread Defiler (force de la carte exilée en coût), Dragon's Fire (révéler ou choisir un Dragon), Draconic Intervention (exil d'un éphémère/rituel, exil à la place de la mort).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players){p.life=20;for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;}0`);
  const resolve=()=>h.js(`resolveTop();pushPending();render();0`);
  const open=(id)=>h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');0`);
  const names=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(',')`);
  for(const n of ['Dread Defiler',"Dragon's Fire",'Draconic Intervention'])h.log(n,await h.jsa(`return (await dbCard(${JSON.stringify(n)})).cov;`));
  // Dread Defiler
  reset();
  const dd=await h.add('Dread Defiler','battlefield','p1');const gb=await h.add('Grizzly Bears','graveyard','p1');
  h.js(`pick=null;R.X=compute(S).X;openCheck(null,null,'ability','${dd}',0);pick.sel={'0':['P:p2']};pick.xs=[['${gb}']];pick.pay={ok:true};render();doStack();0`);resolve();
  h.log('Defiler : PV p2',h.js(`P_('p2').life`),'exil',names('exile'));
  // Dragon's Fire
  const fire=async(label,setup)=>{reset();const t=await h.add('Colossal Dreadmaw','battlefield','p2');const id=await h.add("Dragon's Fire",'hand','p1');const s=await setup();open(id);
    h.js(`pick.sel={'0':['${t}']};${s.d?`pick.optSel=[0];pick.xs={0:['${s.d}']};`:''}pick.pay={ok:true};doStack();0`);if(s.after)await s.after();resolve();
    h.log(label,h.js(`S.perms.find(p=>p.uid==='${t}')?('blessures '+S.perms.find(p=>p.uid==='${t}').damage):'détruit'`));};
  await fire('Fire sans Dragon :',async()=>({}));
  await fire('Fire Dragon choisi (5/5) puis +1/+1 :',async()=>{const d=await h.add('Shivan Dragon','battlefield','p1');return{d,after:()=>h.js(`S.perms.find(p=>p.uid==='${d}').counters={'+1/+1':1};render();0`)};});
  await fire('Fire Dragon choisi puis parti (LKI 4) :',async()=>{const d=await h.add('Wind Drake','battlefield','p1');h.js(`const p=S.perms.find(p=>p.uid==='${d}');p.card={...p.card,sub:['Dragon']};p.counters={'+1/+1':2};render();0`);return{d,after:()=>h.js(`removePerm('${d}','gy',compute(S).X);render();0`)};});
  await fire('Fire Dragon révélé (5/5) puis défaussé :',async()=>{const d=await h.add('Shivan Dragon','hand','p1');return{d,after:()=>h.js(`moveEntry(takeCard('${d}'),'graveyard');0`)};});
  // Draconic Intervention
  reset();
  const gr=await h.add('Grizzly Bears','battlefield','p2');const dr=await h.add('Shivan Dragon','battlefield','p2');const big=await h.add('Colossal Dreadmaw','battlefield','p2');
  const bolt=await h.add('Lightning Bolt','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');await h.add('Divination','graveyard','p1');
  const di=await h.add('Draconic Intervention','hand','p1');open(di);
  h.log('choix proposés :',h.js(`xCheck(xCosts(pick)[0],0,pick,compute(S).X).opts.map(o=>o[1]).join(', ')`));
  const dv=h.js(`Z('p1','graveyard').find(e=>e.card.name==='Divination').id`);
  h.js(`pick.xs={0:['${dv}']};pick.pay={ok:true};doStack();0`);resolve();
  h.log('X=3 : cimetière p2',names('graveyard','p2'),'| exil p2',names('exile','p2'),'| exil p1',names('exile'));
  h.log('survivants',h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>X.objs[p.uid].name+' '+(p.damage||0)).join(', ')})()`));
  h.js(`const X=compute(S).X;runActions([{do:'destroy',to:'target'}],{name:'x',controller:'p1',params:{},srcUid:null},X,['${big}'],{},'d');flushBatch(X);render();0`);
  h.log('Dreadmaw blessé détruit ensuite : exil p2',names('exile','p2'));
};
