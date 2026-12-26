// Tsabo's Web : les terrains à capacité activée non-mana (dont le cyclage, 702.29b) ne se dégagent pas à l'étape de dégagement.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  await h.add("Tsabo's Web",'battlefield','p2');
  for(const n of ['Forest','Mutavault','Wasteland','Tranquil Thicket','Command Tower'])await h.add(n,'battlefield','p1');
  h.js(`S.active='p1';for(const p of S.perms)p.tapped=true;R={X:compute(S).X};enterStep('untap');0`);
  h.log('restent engagés :',h.js(`S.perms.filter(p=>p.controller==='p1'&&p.tapped).map(p=>p.card.name).join(', ')`));
};
