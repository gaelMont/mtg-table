// False Orders : retire du combat une créature du joueur attaqué ; les attaquants bloqués par elle seule sont débloqués ; peut la faire bloquer un attaquant (506.4, 509.1).
module.exports=async(W,h)=>{
  const setup=async(phase)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='${phase}';0`);
    const A=await h.add('Grizzly Bears','battlefield','p1'),B=await h.add('Hill Giant','battlefield','p1');
    const b1=await h.add('Llanowar Elves','battlefield','p2'),b2=await h.add('Grizzly Bears','battlefield','p2'),b3=await h.add('Hill Giant','battlefield','p2');
    h.js(`S.combat={attackers:{'${A}':'p2','${B}':'p2'},blockers:{'${b1}':'${A}','${b2}':'${A}','${b3}':'${B}'},blocked:{'${A}':true,'${B}':true},declaredA:true,declaredB:true,fsDone:false,dmgDone:false,hadFS:{},assign:{}};0`);
    await h.add('False Orders','hand','p1');
    return {A,B,b1,b2,b3};
  };
  const cast=(t)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='False Orders');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${t}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  const ans=(v)=>{for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer(${v===null?`[]`:`['${v}']`})`);};
  const st=(o)=>h.log(' B bloqué :',h.js(`!!S.combat.blocked['${o.B}']`),'; A bloquée :',h.js(`!!S.combat.blocked['${o.A}']`),'; b3 bloque :',h.js(`S.combat.blockers['${o.b3}']===undefined?'rien':(S.combat.blockers['${o.b3}']==='${o.A}'?'A':'B')`),'; b1 bloque A :',h.js(`S.combat.blockers['${o.b1}']==='${o.A}'`));
  let o=await setup('main1');
  h.log('A hors étape de blocage :',h.js(`(()=>{const c=Z('p1','hand')[0].card;S.active='p1';pick={mode:'cast',kind:'cast',card:c,player:'p1',fromZone:'hand',modes:null};const t=timing(c,'p1','cast');pick=null;return t.ok})()`));
  h.log('B cible filtrée : créature du défenseur',h.js(`match(compute(S).X.objs['${o.b3}'],{types:['Creature'],defCtl:1},compute(S).X,{controller:'p1'})`),'; créature de l\'attaquant',h.js(`match(compute(S).X.objs['${o.A}'],{types:['Creature'],defCtl:1},compute(S).X,{controller:'p1'})`));
  o=await setup('block');
  h.log('C b3 (seul bloqueur de B), la fait bloquer A');cast(o.b3);ans(o.A);st(o);
  o=await setup('block');
  h.log('D b3 retirée, aucun blocage choisi');cast(o.b3);ans(null);st(o);
  o=await setup('block');
  h.log('E b1 retirée : A reste bloquée (b2 la bloque aussi)');cast(o.b1);ans(null);st(o);
  o=await setup('block');
  h.js(`combatDrop(S.combat,'${o.b2}');0`);
  h.log('F b2 déjà partie, puis b1 retirée : A reste bloquée');cast(o.b1);ans(null);st(o);
};
