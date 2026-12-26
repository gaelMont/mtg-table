// Honored Hierarch : vigilance et mana de toute couleur seulement tant qu'elle est renommée (702.112b, 613.1f).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const w=await h.add('Honored Hierarch','battlefield','p1');
  const st=()=>h.js(`(()=>{const o=compute(S).X.objs['${w}'];const ab=o.abilities||[];return 'PT '+o.p+'/'+o.t+' ; vigilance '+ab.some(a=>a.kind==='keyword'&&a.name==='Vigilance')+' ; mana '+ab.filter(a=>a.kind==='mana').length})()`);
  h.log('avant :',await st());
  h.js(`emit({type:'damage',uid:'${w}',src:S.perms.find(p=>p.uid==='${w}'),target:'P:p2',toPlayer:'p2',toCreature:false,combat:true,n:1},compute(S).X);pushPending();for(let i=0;i<6&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  h.log('après :',await st());
};
