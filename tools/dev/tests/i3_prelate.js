// Sanctum Prelate : sorts non-créature de valeur de mana égale au nombre choisi ne peuvent pas être lancés.
module.exports=async(W,h)=>{
  const pr=await h.add('Sanctum Prelate','battlefield','p2');
  await h.js(`(S.perms.find(p=>p.uid===${JSON.stringify(pr)})||S.perms.find(p=>p.card.name==='Sanctum Prelate')).params.chosenNumber=1`);
  const t=async(n)=>{const id=await h.add(n,'hand','p1');return h.js(`(()=>{const l=locate(${JSON.stringify(id)});const c=l.e.card;S.active='p1';S.phase='main1';S.stack=[];pick={mode:'cast',kind:'cast',card:c,player:'p1',fromZone:'hand',modes:null};const t=timing(c,'p1','cast');pick=null;return t.ok?'lançable':'interdit'})()`);};
  h.log('Lightning Bolt (mv 1)', await t('Lightning Bolt'));
  h.log('Counterspell (mv 2)', await t('Counterspell'));
  h.log('Grizzly Bears (mv 2)', await t('Grizzly Bears'));
  h.log('Elvish Mystic (créature mv 1)', await t('Elvish Mystic'));
};
