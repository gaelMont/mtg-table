// All-Seeing Arbiter : -X/-0, X = valeurs de mana différentes dans ton cimetière, jusqu'à ton prochain tour (608.2h)
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;Z('p1','graveyard').length=0;0`);
  await h.add('All-Seeing Arbiter','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  for(const n of ['Grizzly Bears','Grizzly Bears','Forest','Giant Growth'])await h.add(n,'graveyard','p1');
  h.js(`S.pending.length=0;emit({type:'discard',player:'p1',card:'x'});for(const t of S.pending)t.sel=['${b}'];pushPending();0`);
  for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`answer(['${b}'])`);
  h.js(`let g=0;while(S.stack.length&&!pick&&g++<5)resolveTop();0`);
  const pt=()=>h.js(`const o=compute(S).X.objs['${b}'];o.p+'/'+o.t`);
  h.log('après défausse (valeurs 2, 0, 1)',pt());
  await h.add('Serra Angel','graveyard','p1');h.log('X figé',pt());
};
