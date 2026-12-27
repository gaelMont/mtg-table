// Mulligan de Londres (103.5) : cartes mises en dessous à chaque mulligan, puis Serum Powder sur la main réduite (103.5b).
const fs=require('fs');const path=require('path');
module.exports=async(W,h)=>{
  h.js(fs.readFileSync(path.resolve(__dirname,'../../../www/game.js'),'utf8'));
  await h.add('Serum Powder','hand','p1');
  for(let i=0;i<6;i++)await h.add('Serum Powder','hand','p1');
  for(let i=0;i<20;i++)await h.add('Forest','library','p1');
  h.js(`S.players.length=2;G.on=true;G.view='mull';G.focus='p1';G.mull={order:['p1','p2'],i:0,n:{p1:0,p2:0},bottom:0,sel:[]};render()`);
  const b=k=>W.document.querySelector('#game [data-g="'+k+'"]');
  const st=t=>h.log(t,'joueur',h.js('G.focus'),'main',h.js(`Z('p1','hand').length`),'dessous',h.js('G.mull?G.mull.bottom:-1'),'exil',h.js(`Z('p1','exile').length`));
  b('mmull').click();st('p1 déclare');
  b('mkeep').click();st('p2 garde');
  h.js(`G.mull.sel=[Z('p1','hand')[0].id];render()`);
  h.js(`Z('p1','hand').push(...Z('p1','library').splice(Z('p1','library').findIndex(e=>e.card.mulliganPowder),1))`);
  h.js(`Z('p1','library').unshift(Z('p1','hand').shift())`);
  h.js(`G.mull.sel=[Z('p1','hand').find(e=>!e.card.mulliganPowder)?.id||Z('p1','hand')[0].id];render()`);
  b('mbottom').click();st('en dessous');
  const L=h.js(`Z('p1','library').length`);
  h.js(`if(!Z('p1','hand').some(e=>e.card.mulliganPowder)){const l=Z('p1','library'),i=l.findIndex(e=>e.card.mulliganPowder),H=Z('p1','hand');l.push(H.pop());H.push(...l.splice(i,1));}render()`);
  b('mpowder').click();st('poudre');
  h.log('pioché',L-h.js(`Z('p1','library').length`),'mulligans',h.js('G.mull.n.p1'));
  for(let i=0;i<10&&b('mmull');i++){b('mmull').click();const k=h.js('G.mull.bottom');h.js(`G.mull.sel=Z('p1','hand').slice(0,${k}).map(e=>e.id);render()`);b('mbottom').click();}
  h.log('fin des mulligans possibles : n',h.js('G.mull.n.p1'),'main',h.js(`Z('p1','hand').length`),'bouton',!!b('mmull'));
  b('mkeep').click();h.log('terminé',h.js('G.mull===null'));
};
