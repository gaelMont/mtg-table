// Bramble Elemental : une Aura devient attachée (résolution, déplacement), pas un Équipement
module.exports=async(W,h)=>{
  const br=await h.add('Bramble Elemental','battlefield','p1');const ours=await h.add('Grizzly Bears','battlefield','p1');
  const au=await h.jsa(`const c=await dbCard('Rancor');const p=addPerm(clone(c),'p1');p.attachedTo='${ours}';render();return p.uid;`);const eq=await h.add('Short Sword','battlefield','p1');
  const n=()=>h.js(`S.perms.filter(p=>p.card.name.includes('Saproling')).length`);
  const go=(x,t)=>h.js(`S.perms.find(p=>p.uid==='${x}').attachedTo='${t}';applySBA({});let i=0;while((S.pending.length||S.stack.length)&&i++<9){if(S.pending.length)pushPending();if(S.stack.length)resolveTop();}0`);
  h.js(`applySBA({});0`);h.log('aura sur ours',n());go(au,br);h.log('aura sur elemental',n());go(au,br);h.log('inchangé',n());go(eq,br);h.log('équipement',n());
};
