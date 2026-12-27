// Arvinox (Mind Flayer, the Shadow) : dessous de chaque bibliothèque adverse exilé face cachée ; sorts de permanent lançables avec n'importe quelle couleur.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','library','exile'])Z(p.id,z).length=0;p.pool=[]});0`);
  const mf=await h.add('Mind Flayer, the Shadow','battlefield','p1');
  await h.add('Grizzly Bears','library','p2');await h.add('Island','library','p2');
  h.js(`render();emit({type:'step',step:'end',player:'p1'},compute(S).X);pushPending();render();resolveTop();render();0`);
  const ex=h.js(`Z('p2','exile').map(e=>e.card.name+(e.faceDown?' face cachée vue par '+e.lookBy:''))`);h.log('exil p2 :',ex.join(', '),'; bibliothèque p2 :',h.js(`Z('p2','library').length`));
  const id=h.js(`Z('p2','exile')[0]?.id`);
  const pm=p=>h.js(`(()=>{const l=locate('${id}');const x=permission(l.e.card,'${id}','exile','${p}');return x?(x.anyMana?'permis (toute couleur)':'permis'):'interdit'})()`);
  h.log('p1 :',pm('p1'),'; p2 :',pm('p2'));
  for(let i=0;i<2;i++){const u=await h.add('Swamp','battlefield','p1');h.js(`render();doManaAb('${u}',manaAbs(R.X.objs['${u}'])[0].i);0`);}
  h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');render();doStack();resolveTop();render();0`);
  h.log('en jeu chez p1 :',h.js(`S.perms.some(p=>p.card.name==='Grizzly Bears'&&R.X.objs[p.uid].controller==='p1')`));
  h.log('créature avec 1 permanent volé :',h.js(`R.X.objs['${mf}'].types.includes('Creature')`));
};
