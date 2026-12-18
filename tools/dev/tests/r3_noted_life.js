// Sigarda's Splendor : total de PV noté à l'arrivée puis à chaque entretien ; pioche si PV >= dernier total noté (614.12).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];Z('p1','library').length=0;0`);
  for(let i=0;i<5;i++)await h.add('Plains','library','p1');
  h.js(`P_('p1').life=20;0`);
  const sp=await h.add("Sigarda's Splendor",'battlefield','p1');
  const noted=()=>h.js(`S.perms.find(p=>p.uid==='${sp}').notedLife`);
  const hand=()=>h.js(`Z('p1','hand').length`);
  h.log('noté à l\'arrivée',await noted());
  const up=async()=>{h.js(`S.active='p1';S.stack=[];S.pending=[];emit({type:'step',step:'upkeep',player:'p1'});pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);};
  await up();h.log('PV 20 = noté : main',await hand(),'noté',await noted());
  h.js(`P_('p1').life=15;0`);await up();h.log('PV 15 < 20 : main',await hand(),'noté',await noted());
  h.js(`P_('p1').life=15;0`);await up();h.log('PV 15 >= 15 : main',await hand(),'noté',await noted());
};
