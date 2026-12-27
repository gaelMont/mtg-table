// Suspects d'oracle (Everything Pizza à Guild Globe) : cibles multiples, facultatifs, coûts « sauf si »
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;});0`);
  const hand=pid=>h.js(`Z('${pid}','hand').map(e=>e.card.name).join()`);
  const resout=(rep)=>h.js(`resolveTop();for(let i=0;i<5&&pick&&pick.qs;i++){const A=Object.assign(window.__A||{},{});pick.qs.forEach(q=>A[q.key]=(${JSON.stringify(rep)})[q.key.split(':')[0]]??(q.a?q.a[0][0]:[q.opts[0][0]]));window.__A=A;pick=null;resolveTop(A);}window.__A=null;0`);
  for(let i=0;i<4;i++){await h.add('Forest','library');}
  // Everything Pizza : le joueur ciblé gagne et pioche, 3 blessures ailleurs, marqueurs sur une autre créature
  const pz=await h.add('Everything Pizza'),a=await h.add('Grizzly Bears'),b=await h.add('Hill Giant','battlefield','p2');
  for(const c of ['W','U','B','R','G','C','C'])h.js(`poolAdd('p1','${c}','',1,false);0`);
  h.js(`R=compute(S);openCheck(null,null,'ability','${pz}',0);pick.sel={'0':['P:p1'],'2':['P:p2'],'3':['${a}']};render();doStack();0`);
  const v=h.js(`P_('p1').life+','+P_('p2').life`);resout({});h.log('Pizza : PV',v,'->',h.js(`P_('p1').life+','+P_('p2').life`),'main p1',hand('p1'),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${a}').counters['+1/+1']||0`));
  // Gilraen : retour immédiat ou à la fin avec marqueurs
  const gi=await h.add('Gilraen, Dúnedain Protector');h.js(`S.perms.find(p=>p.uid==='${gi}').enteredTurn=-1;0`);
  for(const rep of ['yes','no']){h.js(`S.perms=S.perms.filter(p=>p.uid==='${gi}');S.perms[0].tapped=false;S.delayed=[];0`);const t=await h.add('Grizzly Bears');for(let i=0;i<2;i++)h.js(`poolAdd('p1','C','',1,false);0`);
    h.js(`R=compute(S);openCheck(null,null,'ability','${gi}',0);pick.sel={'0':['${t}']};render();doStack();0`);resout({mr:rep});
    const n=()=>h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>Object.keys(p.counters||{}).join()||'sans marqueur').join()`);h.log('Gilraen',rep,': tout de suite',n()||'exilée','différés',h.js(`S.delayed.length`));
    if(rep==='no'){h.js(`S.phase='main2';enterStep('end');pushPending();0`);resout({});h.log('  à la fin :',n()||'exilée');}}
  // Grip of Amnesia : payer exile tout le cimetière, même vide
  h.log('Grip :',h.js(`putCard('p2','graveyard',{name:'x',types:['Instant']});putCard('p2','graveyard',{name:'y',types:['Instant']});payCostNow('p2','ExileGraveyard',compute(S).X).ok+' cimetière '+Z('p2','graveyard').length+' ; vide '+payCostNow('p2','ExileGraveyard',compute(S).X).ok`));
  // Gremlin Mine : on peut retirer moins de quatre marqueurs ; Flitwing : remplacement facultatif ; Licid : fin d'effet
  h.log('Gremlin upTo',(await h.jsa(`return (await dbCard('Gremlin Mine')).activations[1].actions[0].upTo`)));
  await h.add('Flitwing, Lyev Detective');
  for(const rep of ['y','n']){h.js(`S.perms=S.perms.filter(p=>p.card.name==='Flitwing, Lyev Detective');0`);h.js(`S.stack.push({uid:'s${rep}',kind:'ability',controller:'p1',name:'essai',params:{},remembered:[],units:[{targets:[],actions:[{do:'token',name:'tk:c_a_treasure_sac',n:2}],parts:[],duration:'eot'}]});0`);resout({tkr:rep});h.log('Flitwing',rep,':',h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name).join()`));}
  h.log('Licid',(await h.jsa(`return (await dbCard('Flanking Licid')).activations[0].actions.map(a=>a.do).join()`)),'| Overload facultatif',await h.jsa(`return (await dbCard('Experimental Overload')).spell.actions[1].optional`));
};
