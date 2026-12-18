// Drown in the Loch : cibles dont la valeur de mana <= cartes du cimetière de leur contrôleur
module.exports=async(W,h)=>{
  const a=await h.add('Grizzly Bears','battlefield','p2');   // mv 2
  const b=await h.add('Serra Angel','battlefield','p2');     // mv 5
  for(let i=0;i<2;i++)await h.add('Forest','graveyard','p2');
  const r=h.js(`(()=>{const f={mvLeCtlGy:1};const out=[];for(const u of [${JSON.stringify(a)},${JSON.stringify(b)}]){const o=R.X.objs[u];out.push(o.name+':'+match(o,f,R.X,{controller:'p1'}));}return out.join(' ')})()`);
  h.log('2 cartes au cimetière',r);
  for(let i=0;i<3;i++)await h.add('Forest','graveyard','p2');
  h.log('5 cartes',h.js(`(()=>{const o=R.X.objs[${JSON.stringify(b)}];return match(o,{mvLeCtlGy:1},R.X,{controller:'p1'})})()`));
};
