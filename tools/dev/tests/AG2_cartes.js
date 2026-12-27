// Innkeeper's Talent, Inferno Trap, Invasion Plans, Interpret the Signs.
module.exports=async(W,h)=>{
  const raz=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.ts.dmgPlCre={};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});render();0`);
  raz();
  const t=await h.add("Innkeeper's Talent");const b=await h.add('Grizzly Bears');const pw=await h.add('Jace Beleren');
  const st=()=>h.js(`(()=>{render();const X=compute(S).X;const w=u=>(X.objs[u].abilities||[]).filter(a=>/^Ward/.test(a.name||'')).length;const p=S.perms.find(x=>x.uid==='${b}');return 'ward ours '+w('${b}')+' pw '+w('${pw}')+' ; +1/+1 '+(p.counters['+1/+1']||0)})()`);
  h.js(`S.perms.find(x=>x.uid==='${pw}').counters.loyalty=3;0`);
  h.log('niv1',await st());
  for(const n of [2,3]){h.js(`S.perms.find(x=>x.uid==='${t}').classLevel=${n};poserMarqueurs(S.perms.find(x=>x.uid==='${b}'),'+1/+1',1,'p1');render();0`);h.log('niv'+n,await st());}
  h.js(`poserMarqueurs(S.players[0],'energy',2,'p1');poserMarqueurs(S.players[1],'poison',1,'p1');poserMarqueurs(S.players[0],'poison',1,'p2');poserMarqueurs(S.perms.find(x=>x.uid==='${pw}'),'loyalty',1,'p1');0`);
  h.log(h.js(`'énergie '+S.players[0].energy+' ; poison adv '+S.players[1].poison+' ; poison subi '+S.players[0].poison+' ; loyauté '+S.perms.find(x=>x.uid==='${pw}').counters.loyalty`));

  raz();
  const c1=await h.add('Grizzly Bears','battlefield','p2'),c2=await h.add('Hill Giant','battlefield','p2'),bolt=await h.add('Shock','hand','p2');
  const trap=()=>h.js(`(()=>{render();const c=dbc_;const w=c.ways[0];return wayCond(w,{player:'p1',card:c},compute(S).X).ok})()`);
  await h.jsa(`window.dbc_=await dbCard('Inferno Trap');return 0`);
  const dmg=(u,n=1)=>h.js(`(()=>{const X=compute(S).X;dealDmg(srcOfObj(X.objs['${u}']),'P:p1',${n},false,X);return 0})()`);
  h.log('trap 0',await trap());dmg(c1);dmg(c1);h.log('trap 1 créature deux fois',await trap());
  h.js(`dealDmg({name:'Shock',types:['Instant'],colors:['R'],controller:'p2',kws:[]},'P:p1',2,false,compute(S).X);0`);h.log('trap + éphémère',await trap());
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${c1}');render();0`);dmg(c2);h.log('trap 2 créatures (dont une partie)',await trap());

  raz();
  await h.add('Invasion Plans','battlefield','p2');
  const a=await h.add('Grizzly Bears'),m=await h.add('Boggart Brute'),d1=await h.add('Hill Giant','battlefield','p2');
  const iss=atk=>h.js(`S.active='p1';S.combat={attackers:${JSON.stringify(atk)},blockers:{},blocked:{}};blkSel={};render();blockIssues(compute(S).X).join(' | ')||'aucune'`);
  h.log('choix',h.js(`S.active='p1';S.combat={attackers:{},blockers:{},blocked:{}};render();blockChooser(compute(S).X).pid`));
  h.log('doit bloquer :',await iss({[a]:'p2'}));
  h.log('menace, un seul bloqueur :',await iss({[m]:'p2'}));

  for(const [top,nom] of [['Hill Giant','Hill Giant'],['Forest','Forest'],[null,'vide']]){
    raz();if(top)await h.add(top,'library','p1');for(let i=0;i<(top?6:0);i++)h.js(`Z('p1','library').push(clone(Z('p1','library')[0]));Z('p1','library')[Z('p1','library').length-1].id='x'+${i};0`);
    await h.jsa(`const c=await dbCard('Interpret the Signs');const so={uid:'so1',kind:'spell',name:c.name,card:clone(c),controller:'p1',src:{controller:'p1',colors:['U'],types:['Sorcery'],name:c.name},units:[{...clone(c.spell),targets:[]}],ans:{}};S.stack.push(so);return 0`);
    h.js(`resolveTop();0`);for(let i=0;i<4&&h.js(`!!(pick&&pick.qs&&pick.qs[pick.i])`);i++)h.js(`answer([]);0`);
    h.log(nom,': main',h.js(`Z('p1','hand').length+' ; pile '+S.stack.length`));
  }
};
