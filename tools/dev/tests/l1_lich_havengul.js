// Havengul Lich : permission de lancer une créature d'un cimetière ce tour-ci, puis gain de ses capacités activées quand on la lance (603.7c, 113.6)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const lich=await h.add('Havengul Lich','battlefield','p1');
  const tgt=await h.add('Prodigal Sorcerer','graveyard','p2');
  const other=await h.add('Grizzly Bears','graveyard','p2');
  const perm=id=>h.js(`(()=>{const l=locate('${id}');return !!permission(l.e.card,'${id}','graveyard','p1')})()`);
  const nacts=()=>h.js(`(()=>{R.X=compute(S).X;const p=S.perms.find(x=>x.uid==='${lich}');return actsOf(p).map(x=>x.a.label.slice(0,28)).join(' / ')})()`);
  h.log('permission avant : cible',perm(tgt),'autre',perm(other));
  h.log('capacités activées de la Liche avant',nacts());
  h.js(`const p=S.perms.find(x=>x.uid==='${lich}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Havengul Lich',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['Z:${tgt}'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.log('permission après : cible',perm(tgt),'autre',perm(other));
  // lancer l'autre carte (hors permission) ne déclenche rien
  h.js(`{const l=locate('${other}');emit({type:'cast',player:'p1',card:l.e.card,cid:'${other}',stackUid:'x'});pushPending();}0`);
  h.log('pile après un autre sort',h.js(`S.stack.length`));
  h.js(`{const l=locate('${tgt}');emit({type:'cast',player:'p1',card:l.e.card,cid:'${tgt}',stackUid:'x'});pushPending();}0`);
  h.log('pile après le lancement de la cible',h.js(`S.stack.map(t=>t.kind).join(',')`));
  h.js(`resolveTop();0`);
  h.log('capacités activées de la Liche après',nacts());
  h.log('fin du tour : effets de capacités',h.js(`S.effects.filter(e=>e.duration==='eot'&&e.src==='${lich}').length`));
};
