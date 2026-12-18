// X fixé à la résolution (608.2h) : Silvergill Douser (compte) et Bloodthirsty Ogre (marqueurs), puis le compte change.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const dou=await h.add('Silvergill Douser','battlefield','p1');
  const m1=await h.add('Merfolk Looter','battlefield','p1');await h.add('Merfolk Looter','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const abil=(src,i,tg)=>h.js(`const p=S.perms.find(x=>x.uid==='${src}');const e=p.card.activations[${i}];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  const st=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  h.log('ours avant',await st(bear));
  abil(dou,0,[bear]);
  h.log('après Douser (3 Merfolk)',await st(bear));
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${m1}');0`);
  h.log('un Merfolk part : reste',await st(bear));
  // Bloodthirsty Ogre : -X/-X, X = marqueurs dévotion au moment de la résolution
  const ogre=await h.add('Bloodthirsty Ogre','battlefield','p1');await h.add('Abyssal Persecutor','battlefield','p1').catch(()=>0);
  const big=await h.add('Hill Giant','battlefield','p2');
  h.js(`S.perms.find(x=>x.uid==='${ogre}').counters.devotion=2;0`);
  abil(ogre,1,[big]);
  h.log('Hill Giant avant ',3+'/'+3,'après (2 marqueurs)',await st(big));
  h.js(`S.perms.find(x=>x.uid==='${ogre}').counters.devotion=0;0`);
  h.log('marqueurs retirés : reste',await st(big));
  // Jungle Wurm : bloqué par 3 créatures, -1/-1 par créature au-delà de la première, fixé à la résolution
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  const w=await h.add('Jungle Wurm','battlefield','p1');
  const b=[];for(let i=0;i<3;i++)b.push(await h.add('Grizzly Bears','battlefield','p2'));
  h.js(`S.combat={attackers:{'${w}':'P:p2'},blockers:{'${b[0]}':'${w}','${b[1]}':'${w}','${b[2]}':'${w}'}};const g=S.perms.find(p=>p.uid==='${w}');const ab=g.card.abilities[0];S.pending.push({uid:'t'+(S.nextId++),srcUid:g.uid,controller:'p1',ab,ev:{type:'becomesBlocked',uid:'${w}',attacker:'${w}'},src:{controller:'p1',colors:['G'],types:['Creature'],name:g.card.name,uid:g.uid,kws:[]},sel:[]});pushPending();resolveTop();0`);
  h.log('Jungle Wurm bloqué par 3',await st(w));
  h.js(`delete S.combat.blockers['${b[2]}'];0`);
  h.log('un bloqueur disparaît : reste',await st(w));
};
