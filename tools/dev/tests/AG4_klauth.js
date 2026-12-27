// Mana restreint (106.6) : jamais sur un coût pendant une résolution ni une capacité, auto et manuel. Klauth au-delà de 30 manas.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={};S.mpool={};S.combat=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';0`);
  const can=ctx=>h.js(`(()=>{const X=compute(S).X;PAYCTX=${ctx};const r=payable('p1','{1}',0,X);PAYCTX=null;return r.ok;})()`);
  const res=`payCostNow('p1','{1}',compute(S).X).ok`;
  const cast=`{card:{types:['Creature']}}`,ab=`{card:{types:['Artifact']},ability:true,srcTypes:['Artifact']}`;
  reset();h.js(`poolAdd('p1','R','spell',2);0`);
  h.log('réserve « sorts » : résolution',h.js(res),'capacité',can(ab),'sort',can(cast));
  h.log('réserve intacte :',h.js(`poolText('p1')`));
  reset();const z=await h.add('Ancient Ziggurat');h.js(`R=compute(S);0`);
  h.log('paiement auto Ziggurat : résolution',h.js(res),'capacité',can(ab),'sort de créature',can(cast));
  h.js(`R=compute(S);doManaAb('${z}',compute(S).X.objs['${z}'].abilities.findIndex(a=>a.kind==='mana'));0`);
  if(h.js(`!!S.manaChoice`))h.js(`S.manaChoice=null;poolAdd('p1','G','creature',1);0`);
  h.log('paiement manuel Ziggurat : résolution',h.js(res),'capacité',can(ab),'sort de créature',can(cast));
  reset();const kl=await h.add('Klauth, Unrivaled Ancient');
  h.js(`S.perms[0].card.p=37;const C=ensureCombat();C.attackers['${kl}']='P:p2';S.phase='attack';emit({type:'attacks',uid:'${kl}',player:'p2',defender:'P:p2'},compute(S).X);pushPending();resolveTop();0`);
  let n=0;while(n<60&&h.js(`!!pick&&pick.mode==='choice'`)){h.js(`answer(pick.qs[pick.i].split?Array(pick.qs[pick.i].total).fill('U'):['U'])`);n++;}
  h.log('questions :',n,'réserve :',h.js(`poolText('p1')`));
};
