// The Stone Brain : la pioche compte les seules cartes exilées de la main (0 si aucune).
module.exports=async(W,h)=>{
  const run=async(inHand)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const z of ['hand','library','graveyard','exile'])Z('p2',z).length=0;0`);
    await h.add('Lightning Bolt','graveyard','p2');
    for(let i=0;i<inHand;i++)await h.add('Lightning Bolt','hand','p2');
    for(const n of ['Lightning Bolt','Lightning Bolt','Island','Forest','Sol Ring'])await h.add(n,'library','p2');
    const u=await h.add('The Stone Brain','battlefield','p1');
    await h.jsa(`const c=await dbCard('The Stone Brain');const a=c.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:'',card:c,srcUid:'${u}',controller:'p1',owner:'p1',units:[{...unitOf(a,''),targets:['P:p2']}],params:{},forced:false});resolveTop();return 1`);
    h.js(`for(let i=0;i<8&&pick;i++){const q=pick.qs[0];if(q.input)answer('Lightning Bolt');else answer((q.opts||q.a).slice(0,q.pickN||1).map(x=>x[0]));}0`);
    h.log('Bolts en main au départ',inHand,':',await h.js(`['graveyard','hand','library','exile'].map(z=>z+' '+Z('p2',z).length).join(', ')`));
  };
  await run(2);await run(0);
};
