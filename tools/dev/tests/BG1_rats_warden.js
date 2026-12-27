// Wave of Rats (retour si blessures de combat à un joueur ce tour) et Warden of the Inner Sky (engager 3, vol et vigilance).
module.exports=async(W,h)=>{
  const run=()=>{let g=0;h.js(`pushPending();0`);while(h.js(`S.stack.length`)&&g++<8){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0])})`);}h.js(`pushPending();0`);}};
  const has=n=>h.js(`S.perms.filter(p=>p.card.name===${JSON.stringify(n)}).map(p=>p.uid).join()`);
  const die=u=>{h.js(`removePerm('${u}','gy',compute(S).X);0`);run();};
  const hit=(u,t,c)=>h.js(`{const X=compute(S).X;dealDmg(X.objs['${u}'],'${t}',1,${c},X);}0`);
  h.js(`S.pending=[];0`);
  let r=await h.add('Wave of Rats','battlefield','p1');die(r);h.log('sans blessures :',has('Wave of Rats')?'revient':'reste mort');
  r=await h.add('Wave of Rats','battlefield','p1');hit(r,'P:p2',false);die(r);h.log('blessures non-combat :',has('Wave of Rats')?'revient':'reste mort');
  r=await h.add('Wave of Rats','battlefield','p1');hit(r,'P:p2',true);die(r);const b=has('Wave of Rats');h.log('blessures de combat :',b?'revient':'reste mort');
  die(b);h.log('seconde mort (nouvel objet, 400.7) :',has('Wave of Rats')?'revient':'reste mort');
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';render();0`);
  const w=await h.add('Warden of the Inner Sky','battlefield','p1');
  for(const n of ['Sol Ring','Grizzly Bears'])await h.add(n,'battlefield','p1');
  await h.add('Forest','library','p1');
  const ids=h.js(`S.perms.map(p=>p.uid)`);
  h.js(`openCheck(null,null,'ability','${w}',0);pick.xs={0:${JSON.stringify([...ids])}};render();doStack();0`);
  h.log('pile',h.js(`S.stack.length`),'engagés',h.js(`S.perms.filter(p=>p.tapped).map(p=>p.card.name).join()`));
  const kw=()=>h.js(`['Flying','Vigilance'].map(k=>compute(S).X.objs['${w}'].abilities?.some(a=>a.name===k)||[...(compute(S).X.objs['${w}'].kw||[])].includes(k)).join()`);
  run();h.log('marqueurs',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${w}').counters)`));h.js(`S.perms.find(p=>p.uid==='${w}').counters={};0`);
  h.log('vol,vigilance avant',kw());
  h.js(`S.perms.find(p=>p.uid==='${w}').counters={'+1/+1':3};0`);
  h.log('avec 3 marqueurs',kw());
};
