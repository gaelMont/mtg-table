// Omnath, Locus of Mana : +1/+1 par mana vert non dépensé, le mana vert persiste d'une étape à l'autre (106.4, 500.5)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.pool={};S.mpool={};S.active='p1';S.phase='main1';0`);
  const d=await h.add('Omnath, Locus of Mana','battlefield','p1');
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${d}'];return o.p+'/'+o.t})()`);
  h.log('sans mana :',pt());
  h.js(`S.mpool.p1={'G|':3,'R|':2};0`);
  h.log('3 {G} + 2 {R} :',pt());
  h.js(`S.mpool.p1={'R|':2};0`);
  h.log('{R} seul :',pt());
  h.js(`S.mpool.p1={'G|':2,'R|':1};enterStep0('combat');0`);
  h.log('après changement d\'étape :',h.js(`JSON.stringify(S.mpool.p1)`),pt());
};
