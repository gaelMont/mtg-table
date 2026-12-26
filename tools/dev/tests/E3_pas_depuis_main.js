// Chainer : hâte pour les créatures non jetons non lancées depuis la main ; permission « un sort de créature » à usage unique
module.exports=async(W,h)=>{
  const run=()=>{h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);};
  await h.add('Chainer, Nightmare Adept','battlefield','p1');
  const haste=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return JSON.stringify(o.abilities).includes('Haste')})()`);
  const enter=async(opts)=>h.jsa(`const c=await dbCard('Grizzly Bears');const p=addPerm(clone(c),'p1',${opts});emit({type:'etb',uid:p.uid},compute(S).X);return p.uid;`);
  const a=await enter('{}');run();const b=await enter(`{castFrom:'hand',castBy:'p1'}`);run();
  h.log('non lancée',haste(a),'lancée de la main',haste(b));
  const g1=await h.add('Hill Giant','graveyard','p1'),g2=await h.add('Grizzly Bears','graveyard','p1');
  const perm=id=>h.js(`(()=>{render();const l=locate('${id}');const q=l&&permission(l.e.card,'${id}','graveyard','p1');return q?q.why+(q.onceEm?' [unique]':''):'non'})()`);
  h.log('avant',perm(g1));
  h.js(`const p=S.perms.find(x=>x.card.name==='Chainer, Nightmare Adept');const act=p.card.activations[0];S.emblems=(S.emblems||[]);S.stack.push({uid:'ab1',kind:'ability',name:p.card.name,text:'',controller:'p1',srcUid:p.uid,units:[{...unitOf(act,''),targets:[]}],params:{}});resolveTop();0`);
  h.log('après activation',perm(g1),perm(g2));
  h.js(`S.active='p1';S.phase='main1';S.priority='p1';P_('p1').pool={R:9,G:9,C:9};render();const l=locate('${g1}');openCheck(l.e.card,'p1','cast',null,null,'${g1}');doStack();0`);
  h.log('après lancement du Giant : Bears lançable',perm(g2),'pile',h.js(`S.stack.map(x=>x.name).join()`));
};
