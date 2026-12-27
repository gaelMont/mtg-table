// Bruenor Battlehammer : +2/+0 par Équipement attaché à chaque créature, {0} pour le premier équipement de chaque tour (118.9)
module.exports=async(W,h)=>{
  const br=await h.add('Bruenor Battlehammer','battlefield','p1');
  const sw=await h.add('Short Sword','battlefield','p1');
  const sw2=await h.add('Short Sword','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.active='p1';S.phase='main1';S.stack=[];0`);
  const pt=()=>h.js(`(()=>{render();const f=u=>R.X.objs[u].p+'/'+R.X.objs[u].t;return 'ours '+f('${bear}')+', Bruenor '+f('${br}')})()`);
  const equip=(s,to)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${s}');openCheck(p.card,'p1','ability',p.uid,0);pick.sel={'0':['${to}']};const c=costOf(pick)||'{0}';render();doStack();if(S.stack.length)resolveTop();pick=null;return c+' '+(S.perms.find(x=>x.uid==='${s}').attachedTo==='${to}'?'attaché':'non attaché')})()`);
  const cost=(s)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${s}');const c=costOf({player:'p1',srcUid:p.uid,act:p.card.activations[0],card:p.card,kind:'ability',sel:{}})||'{0}';return c})()`);
  h.log('avant',pt());
  h.log('1re',equip(sw,bear));
  h.log('2e coût',cost(sw2));
  h.js(`poolAdd('p1','C','',1);0`);
  h.log('2e',equip(sw2,bear));
  h.log('après',pt());
  h.js(`S.turn++;S.ts.actv=[];S.active='p2';render();0`);
  h.log('tour adverse, coût',cost(sw));
};
