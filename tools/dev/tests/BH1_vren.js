// Vren : les créatures adverses sont exilées au lieu de mourir, et comptées (créatures exilées ce tour-ci) pour les jetons Rat.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.blessing=false;for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;});0;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};`);
  const v=await h.add('Vren, the Relentless'),a=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Llanowar Elves','battlefield','p2'),m=await h.add('Grizzly Bears');
  const art=await h.add('Sol Ring','battlefield','p2');
  h.js(`(()=>{const X=compute(S).X;removePerm('${a}','gy',X);removePerm('${b}','exile',X);removePerm('${m}','exile',X);removePerm('${art}','exile',X);})();render();0`);
  h.log('cimetières p2 :',h.js(`Z('p2','graveyard').length`),'; exil p2 :',h.js(`Z('p2','exile').length`));
  h.js(`emit({type:'step',step:'end',player:'p2'},compute(S).X);pushPending();resolveTop();render();0`);
  h.log('jetons :',h.js(`S.perms.filter(p=>p.card.token).map(p=>R.X.objs[p.uid].name+' '+R.X.objs[p.uid].p+'/'+R.X.objs[p.uid].t+' '+R.X.objs[p.uid].controller).join(' | ')`));
  /* ruling : Vren détruit en même temps que les créatures adverses : elles sont quand même exilées */
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts.exiledCr=[];Z('p2','exile').length=0;0`);
  await h.add('Vren, the Relentless');await h.add('Grizzly Bears','battlefield','p2');await h.add('Llanowar Elves','battlefield','p2');
  const w=await h.add('Wrath of God','hand');
  h.js(`(()=>{const l=locate('${w}');openCheck(l.e.card,'p1','cast',null,null,'${w}');pick.sel={};doStack();resolveTop();render();})();0`);
  h.log('Wrath : exil p2',h.js(`Z('p2','exile').length`),'; comptées',h.js(`(S.ts.exiledCr||[]).length`),'; restent',h.js(`S.perms.length`));
};
