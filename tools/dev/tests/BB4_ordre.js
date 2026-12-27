// « Le reste au-dessous dans l'ordre de votre choix » (401.4) : le joueur ordonne ; « ordre aléatoire » : aucune question.
module.exports=async(W,h)=>{
  const run=(n,answers)=>h.jsa(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.ts={};pick=null;Z('p1','hand').length=0;Z('p1','library').length=0;Z('p1','graveyard').length=0;for(const x of ['Opt','Shock','Divination','Negate','Duress']){const c=await dbCard(x);Z('p1','library').push(putCard('p1','library',clone(c)));Z('p1','library').pop();}
    const c=clone(await dbCard(${JSON.stringify(n)}));const find=o=>{if(!o||typeof o!=='object')return null;if(o.do==='dig')return o;for(const v of Object.values(o)){const r=find(v);if(r)return r;}return null;};const d=find(c);const L=Z('p1','library');const A={};const asked=[];const rep=${answers};const snap=JSON.stringify(S);
    for(let i=0;i<6;i++){try{runActions([d],{controller:'p1',name:c.name,card:c,params:{},remCards:[]},compute(S).X,[],A,'t');break;}catch(e){if(!e.__need)throw e;const q=e.__need;S=JSON.parse(snap);rebuildEnt();asked.push(q.key.split(':')[0]+(q.order?'(ordre '+q.pickN+')':''));A[q.key]=rep(q);}}
    return 'questions '+(asked.join(',')||'aucune')+' | main '+Z('p1','hand').map(e=>e.card.name).join(',')+' | bibliothèque '+Z('p1','library').map(e=>e.card.name).join(',')`);
  const inverse=`q=>q.order?q.opts.map(o=>o[0]).reverse():[q.opts[0][0]]`;
  h.log('Zurgo, ordre inversé :',await run('Zurgo and Ojutai',inverse));
  const r=await run('Sigarda, Champion of Light',inverse);h.log('Sigarda, ordre aléatoire :',r.split(' | ')[0]);
};
