// Rowan Kenrith +2 : pendant le prochain tour du joueur ciblé, ses créatures attaquent si elles le peuvent ; l'effet se termine à la fin de ce tour (508.1d, 611.2a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=1;0`);
  const rw=await h.add('Rowan Kenrith','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const c=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`for(const p of S.perms)p.sick=false;0`);
  const loy=()=>h.js(`S.perms.find(p=>p.uid==='${rw}').counters.loyalty`);
  const iss=()=>h.js(`(()=>{atkSel={};const X=compute(S).X;return attackIssues(X).filter(x=>/doit attaquer|attaque/.test(x)).map(x=>x.split(' doit')[0]).join(' ; ')||'aucune obligation'})()`);
  h.log('loyauté initiale',loy());
  h.js(`openCheck(null,null,'ability','${rw}',0);pick.sel={'0':['P:p2']};render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('loyauté après +2',loy(),'| effets durables',h.js(`S.emblems.length+' '+S.emblems[0]?.duration+' joueur '+S.emblems[0]?.durPlayer`));
  h.log('tour de p1 (créature de p1 non concernée)',iss());
  h.js(`enterStep('cleanup');0`);
  h.log('après le nettoyage du tour de p1',h.js(`S.emblems.length`));
  h.js(`S.active='p2';S.turn=2;0`);
  h.log('tour de p2',iss());
  h.js(`enterStep('cleanup');0`);
  h.log('après le nettoyage du tour de p2',h.js(`S.emblems.length`));
  h.log('tour suivant de p2',iss());
};
