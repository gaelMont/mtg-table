// Capacités activées accordées : elles apparaissent sur le permanent et s'activent en payant leur coût.
module.exports=async(W,h)=>{
  const perm=u=>h.js(`S.perms.find(p=>p.uid==='${u}')`);
  const acts=u=>h.js(`compute(S);render();actsOf(S.perms.find(p=>p.uid==='${u}')).map(x=>x.i)`);
  const attach=(a,b)=>h.js(`S.perms.find(p=>p.uid==='${a}').attachedTo='${b}';render();0`);
  const act=(u,label,tg,xs)=>{const i=h.js(`(actsOf(S.perms.find(p=>p.uid==='${u}')).find(x=>x.a.label.includes(${JSON.stringify(label)}))||{}).i`);if(i==null){h.log('ABSENTE',label);return;}
    h.js(`for(const k in S.players){};openCheck(null,null,'ability','${u}',${JSON.stringify(i)});pick.sel={'0':${JSON.stringify(tg||[])}};pick.xs=${JSON.stringify(xs||{})};pick.pool=null;render();doStack();0`);
    if(h.js(`!!pick`)){h.log('REFUS',label);h.js(`pick=null;0`);return;}h.js(`resolveTop();0`);};
  h.js(`for(const p of S.players)p.mana={W:9,U:9,B:9,R:9,G:9,C:9};0`);
  const sl=await h.add('Crypt Sliver');const sl2=await h.add('Acidic Sliver');
  h.js(`S.perms.forEach(p=>p.enteredTurn=0);0`);
  h.log('sliver capacités',acts(sl).length);
  act(sl,'Regenerate',[sl2]);h.log('régénération',perm(sl2).regen,'source engagée',!!perm(sl).tapped);
  const l0=h.js(`P_('p2').life`);act(sl,'deals 2 damage',['P:p2']);h.log('acidic',l0-h.js(`P_('p2').life`),'sacrifié',!perm(sl));
  const b=await h.add('Grizzly Bears');const ham=await h.add('Deconstruction Hammer');const ring=await h.add('Sol Ring','battlefield','p2');
  h.js(`S.perms.forEach(p=>p.enteredTurn=0);0`);attach(ham,b);
  act(b,'Destroy target artifact',[ring],{'0':[ham],'1':[ham]});h.log('marteau sacrifié',!perm(ham),'anneau détruit',!perm(ring),'ours engagé',!!perm(b).tapped);
  const aura=async(n,u)=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'p1');p.attachedTo='${u}';render();return p.uid;`);
  const b2=await h.add('Grizzly Bears');const pun=await aura("Heliod's Punishment",b2);h.js(`S.perms.forEach(p=>p.enteredTurn=0);S.perms.find(p=>p.uid==='${pun}').counters.task=2;render();0`);
  act(b2,'task counter');h.log('marqueurs task',perm(pun)?.counters.task);h.js(`S.perms.find(p=>p.uid==='${b2}').tapped=false;render();0`);act(b2,'task counter');h.log('punition détruite',!perm(pun));
  const b3=await h.add('Grizzly Bears');const pole=await h.add('Fishing Pole');h.js(`S.perms.forEach(p=>p.enteredTurn=0);0`);attach(pole,b3);
  act(b3,'bait',[],{'0':[pole],'1':[pole]});h.log('appât',perm(pole).counters.bait,'canne engagée',!!perm(pole).tapped);
  const food=await h.add('Food Fight');const rg=await h.add('Sol Ring');const l1=h.js(`P_('p2').life`);act(rg,'Food Fight',['P:p2']);h.log('food fight',l1-h.js(`P_('p2').life`),'sacrifié',!perm(rg));
  const l2=h.js(`P_('p2').life`);const oi=await aura("Oracle's Insight",b3);const n0=h.js(`Z('p1','hand').length`);const jc=await h.add('Jace Beleren');await aura("Rowan's Talent",jc);h.js(`S.active='p1';S.phase='main1';const p=S.perms.find(p=>p.uid==='${jc}');p.counters.loyalty=3;render();0`);act(jc,'gets +2/+0',[b3]);h.log('talent loyauté',perm(jc).counters.loyalty,'ours',h.js(`compute(S).X.objs['${b3}'].p`));
};
