// Mari : la créature adverse morte est exilée avec un marqueur « hit » (Etrata le compte), puis le marqueur est retiré contre pioche et trésors.
module.exports=async(W,h)=>{
  h.js(`for(const q of ['library','graveyard','hand','exile'])for(const p of ['p1','p2'])Z(p,q).splice(0);S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  for(let i=0;i<4;i++)await h.add('Island','library','p1');
  const m=await h.add('Mari, the Killing Quill','battlefield','p1');const v=await h.add('Grizzly Bears','battlefield','p2');
  const run=()=>h.js(`(()=>{let g=0;while(g++<10&&!pick&&(S.stack.length||S.pending.length)){pushPending();if(!pick)resolveTop();}return 0})()`);
  h.js(`removePerm('${v}','gy',compute(S).X);0`);run();
  const st=()=>h.js(`'exil '+Z('p2','exile').map(e=>e.card.name+' hit='+((e.counters||{}).hit||0)).join()+' | main '+Z('p1','hand').length+' | trésors '+S.perms.filter(p=>p.card.name==='Treasure').length`);
  h.log('mort :',st());
  const hit=()=>{h.js(`{const X=compute(S).X;dealDmg(X.objs['${m}'],'P:p2',3,true,X);}pushPending();0`);run();};
  hit();h.log('choix :',h.js(`pick?pick.qs[0].opts.map(o=>o[1]).join(' / '):'-'`));
  h.js(`(()=>{const q=pick.qs[0],P=pick;pick=null;(P.done||resolveTop)({...P.A,[q.key]:[q.opts[0][0]]});return 0})()`);
  h.log('retrait :',st());
  hit();h.log('sans marqueur :',st(),h.js(`pick?'question':'aucune question'`));
};
