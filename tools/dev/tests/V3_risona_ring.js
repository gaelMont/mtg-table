// Risona (marqueur indestructible, « si » 603.4) et Ring of Thune (« si elle est blanche », 608.2h).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const r=await h.add('Risona, Asari Commander');
  const run=`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}`;
  const st=()=>h.js(`(()=>{const p=S.perms.find(q=>q.card.name==='Risona, Asari Commander');return (p.counters.Indestructible||0)+' indestructible='+hasKw(compute(S).X.objs[p.uid],'Indestructible')})()`);
  const hit=()=>h.js(`emit({type:'damage',uid:'${r}',source:'${r}',target:'P:p2',n:3,combat:true});0`);
  const R=`S.perms.find(q=>q.card.name==='Risona, Asari Commander').uid`;
  h.js(`const x=${R};dealDmg(srcOfObj(compute(S).X.objs[x]),'P:p2',3,true,compute(S).X);${run};0`);
  h.log('après blessures de combat au joueur :',st());
  h.js(`const x=${R};dealDmg(srcOfObj(compute(S).X.objs[x]),'P:p2',3,true,compute(S).X);${run};0`);
  h.log('deuxième fois :',st());
  await h.add('Grizzly Bears',undefined,'p2');
  h.js(`const b=S.perms.find(p=>p.card.name==='Grizzly Bears').uid;dmgBatch={};dealDmg(srcOfObj(compute(S).X.objs[b]),'P:p1',2,true,compute(S).X);flushBatch(compute(S).X);${run};0`);
  h.log('après blessures de combat à toi :',st());

  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const up=async (name,remove)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];0`);await h.add('Ring of Thune');await h.add(name);
    h.js(`const e=S.perms.find(p=>p.card.name==='Ring of Thune'),c=S.perms.find(p=>p.card.name!=='Ring of Thune');e.attachedTo=c.uid;emit({type:'step',step:'upkeep',player:'p1'});pushPending();${remove?"removePerm(e.uid,'gy',compute(S).X);":''}if(S.stack.length)resolveTop();0`);
    return h.js(`S.perms.find(p=>p.card.name!=='Ring of Thune').counters['+1/+1']||0`);};
  h.log('blanche :',await up('Savannah Lions'));
  h.log('verte :',await up('Grizzly Bears'));
  h.log('Anneau détruit en réponse :',await up('Savannah Lions',1));
};
