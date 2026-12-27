// Vivi Ornitier : capacité de mana à X = force, à ton tour seulement, une fois par tour (602.5b, 605.3b)
module.exports=async(W,h)=>{
  h.js(`S=fresh();pick=null;S.turn=3;S.active='p1';S.phase='main1';render();0`);
  const v=await h.add('Vivi Ornitier','battlefield','p1');
  const i=h.js(`render();R.X.objs['${v}'].abilities.findIndex(a=>a.kind==='mana')`);
  const run=lab=>{const r=h.js(`toast='';S.manaChoice=null;render();doManaAb('${v}',${i});if(S.manaChoice){const mc=S.manaChoice;S.manaChoice=null;mc.units.forEach((u,k)=>mc.picks[k]=k?'R':'U');doManaAb(mc.u,mc.i,mc.picks,mc.paid);}const P=poolOf('p1');const o=JSON.stringify(P);S.mpool={};o+' '+toast`);h.log(lab,':',r);};
  run('force 0');
  h.js(`S.perms[0].counters['+1/+1']=3;S.turn=4;render();0`);run('force 3');run('deuxième fois');
  h.js(`S.turn=5;S.active='p2';render();0`);run('tour adverse');
};
