// Zndrsplt's Judgment : amis (copie de leur créature) puis ennemis (renvoi d'une créature)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';render();0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Elvish Mystic','battlefield','p1');await h.add('Sol Ring','battlefield','p1');
  await h.add('Hill Giant','battlefield','p2');await h.add('Ornithopter','battlefield','p2');
  const r=await h.jsa(`const c=await dbCard("Zndrsplt's Judgment");const so={name:c.name,controller:'p1',params:{},srcUid:null};const A={};const Q=[];let out;for(let i=0;i<12;i++){const snap=clone(S);try{out=runActions(c.spell.actions,so,compute(S).X,[],A,'t');break;}catch(e){const q=e.__need||e;if(!q.opts)throw e;S=snap;Q.push(q.q+' ['+q.opts.map(x=>x[1]).join('/')+']');A[q.key]=[q.opts[0][0]];}}render();return Q.join(' ## ')+' ## '+out.join(' | ');`);
  for(const l of r.split(' ## '))h.log(l);
  h.log(h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>p.controller+':'+X.objs[p.uid].name+(p.card.token?'(jeton)':'')).join(', ')})()`));
};
