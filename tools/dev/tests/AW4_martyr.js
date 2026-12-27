// Blood of the Martyr : ordre redirection / prévention au choix du contrôleur de la créature (616.1) ; en combat, une seule question (510.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';pick=null;S.players.forEach(p=>p.life=40);S.optRedir=[{id:'or1',ctl:'p1',name:'Blood of the Martyr',turn:S.turn,filter:{types:['Creature']}}];0`);
  const life=()=>h.js(`S.players.map(p=>p.life).join('/')`);
  const q=()=>h.js(`pick?.mode==='choice'?pick.qs[0].q.slice(0,60)+(pick.qs[0].pickN?' ['+pick.qs[0].opts.length+' choix, min '+pick.qs[0].pickMin+']':''):'-'`);
  const answer=a=>h.js(`(()=>{const q=pick.qs[0];const done=pick.done;const A={...pick.A,[q.key]:${JSON.stringify(a)}};pick=null;done(A);})()`);
  const st=u=>h.js(`(()=>{const p=S.perms.find(p=>p.uid===${JSON.stringify(u)});return p?(p.damage||0)+' blessure(s), bouclier '+(p.shield||0):'partie';})()`);
  const hit=(u,n)=>h.js(`topRun(()=>{logm(dealDmg({name:'Test',controller:'p2',colors:['B'],types:['Creature'],kws:[]},${JSON.stringify(u)},${n},false,compute(S).X));});0`);
  const k=await h.add('White Knight','battlefield','p2');
  hit(k,3);h.log('protection :',q());answer('prev');h.log('  prévention :',q(),life(),st(k));
  hit(k,3);answer('redir');h.log('  redirection :',q());answer('y');h.log('  oui',life(),st(k));
  const g=await h.add('Craw Wurm','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid===${JSON.stringify(g)}).shield=2;0`);
  hit(g,5);h.log('bouclier 2 :',q());answer('prev');h.log('  puis',q());answer('y');h.log('  oui',life(),st(g));
  // combat : Guivre bloquée par deux créatures, quatre paquets de blessures, une seule question
  h.js(`S.perms=[];S.players.forEach(p=>p.life=40);0`);
  const a=await h.add('Craw Wurm','battlefield','p1');const b=await h.add('Hill Giant','battlefield','p2');const c=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.combat={attackers:{'${a}':'p2'},blockers:{'${b}':'${a}','${c}':'${a}'},blocked:{'${a}':true},assign:{'${a}':{'${b}':3,'${c}':3}},hadFS:{}};S.phase='cdamage';render();topRun(()=>dealDamage(true));0`);
  h.log('combat :',q());
  const ids=h.js(`pick.qs[0].opts.map(o=>o[0])`);
  answer([ids.find(x=>x.startsWith(b)),ids.find(x=>x.endsWith(b))]);
  h.log('  après',q(),life(),'Guivre',st(a),'| Géant',st(b),'| Ours',st(c));
};
