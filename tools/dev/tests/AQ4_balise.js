// Interplanar Beacon : deux couleurs différentes, mana réservé aux sorts de planeswalker (106.1, 106.6).
module.exports=async(W,h)=>{
  const b=await h.add('Interplanar Beacon');const i=h.js(`compute(S).X.objs['${b}'].abilities.findIndex(a=>/different/.test(a.text||''))`);
  const essai=picks=>{h.js(`S.mpool={};S.pool={p1:'{C}',p2:''};S.manaChoice=null;toast='';S.perms.find(p=>p.uid==='${b}').tapped=false;render();doManaAb('${b}',${i},${JSON.stringify(picks)},{});0`);
    h.log(picks.join(''),'engagée',h.js(`!!S.perms.find(p=>p.uid==='${b}').tapped`),'réserve',h.js(`JSON.stringify(S.mpool.p1||{})`));};
  essai(['W','W']);essai(['W','U']);
  const ok=(t)=>h.js(`(()=>{PAYCTX={card:{types:['${t}'],cost:'{W}{U}'}};const r=payable('p1','{W}{U}',0,compute(S).X,null,'',[]).ok;PAYCTX=null;return r;})()`);
  h.log('paie un planeswalker',ok('Planeswalker'),'| un éphémère',ok('Instant'));
};
