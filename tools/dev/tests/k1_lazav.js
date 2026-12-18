// Lazav, the Multifarious : devient une copie d'une carte de créature de valeur de mana X du cimetière, nom conservé, légendaire, garde la capacité (707.2, 707.9b)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const lz=await h.add('Lazav, the Multifarious','battlefield','p1');
  const bear=await h.add('Grizzly Bears','graveyard','p1');
  const info=()=>h.js(`(()=>{const o=compute(S).X.objs['${lz}'];return o.name+' '+o.p+'/'+o.t+' '+o.super?.join('+')+' '+o.types.join('+')+' '+o.sub.join('+')+' act='+(S.perms.find(p=>p.uid==='${lz}').card.activations||[]).length})()`);
  h.log('avant',await info());
  const run=(x,id)=>h.js(`const p=S.perms.find(x=>x.uid==='${lz}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['Z:${id}'],targets2:[]}],params:{X:${x}},forced:false,thisAb:e});resolveTop();0`);
  const leg=(x)=>h.js(`(()=>{const p=S.perms.find(q=>q.uid==='${lz}');const e=p.card.activations[0];S.stack=[{uid:'s1',src:p,controller:'p1',params:{X:${x}}}];const r=legalAny('Z:${bear}',e.target,p,R.X);S.stack=[];return r.ok+' '+r.why.join('/')})()`);
  h.log('légalité mv 2, X=2',await leg(2));
  h.log('légalité mv 2, X=3',await leg(3));
  run(2,bear);
  h.log('après X=2',await info());  h.log('capacité activée conservée',await h.js(`compute(S).X.objs['${lz}'].abilities.filter(a=>a.kind==='activated').length`));
};
