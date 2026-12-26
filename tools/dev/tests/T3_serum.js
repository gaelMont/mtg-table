// Serum Powder : au mulligan, exiler la main et repiocher autant, sans compter comme un mulligan (103.5b).
const fs=require('fs');const path=require('path');
module.exports=async(W,h)=>{
  h.js(fs.readFileSync(path.resolve(__dirname,'../../../www/game.js'),'utf8'));
  await h.add('Serum Powder','hand','p1');
  for(let i=0;i<6;i++)await h.add('Grizzly Bears','hand','p1');
  for(let i=0;i<10;i++)await h.add('Forest','library','p1');
  h.js(`G.on=true;G.view='mull';G.focus='p1';G.mull={order:['p1'],i:0,n:{p1:2},bottom:0,sel:[]};render()`);
  const btn=()=>W.document.querySelector('#game [data-g="mpowder"]');
  h.log('bouton',!!btn());btn().click();
  h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`));
  h.log('exil',h.js(`Z('p1','exile').length`),'mulligans',h.js(`G.mull.n.p1`),'biblio',h.js(`Z('p1','library').length`));
  h.log('bouton après',!!btn());
};
