// Transmutation Font : sacrifier trois jetons artefacts de noms différents (201.2b)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  const f=await h.add('Transmutation Font','battlefield','p1');
  const tok=async n=>h.jsa(`await dbCard('Grizzly Bears');try{await dbCard('Transmutation Font')}catch(e){}const c=clone(TOKENS['tk:${n}']||DBTOK?.['tk:${n}']||cardByName('tk:${n}'));c.token=true;const p=addPerm(c,'p1');render();return p.uid`);
  const a=await tok('c_a_food_sac'),b=await tok('c_a_food_sac'),c=await tok('c_a_clue_draw');
  const chk=ids=>h.js(`(()=>{const X=compute(S).X;const card=S.perms.find(p=>p.uid==='${f}').card;const ex=card.activations[1].extra[0];const r=xCheck(ex,0,{player:'p1',srcUid:'${f}',xs:[${JSON.stringify(ids)}]},X);return r.ok+' '+r.txt})()`);
  h.log('deux noms',chk([a,b,c]));
  const d=await tok('c_a_blood_draw');
  h.log('noms en double',chk([a,b,c]));
  h.log('trois noms',chk([a,c,d]));
};
