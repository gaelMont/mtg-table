// Myr Superion : convoquer (Chief Engineer) n'est pas dépenser du mana (702.51a) ; la réserve ordinaire reste refusée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};S.combat=null;S.blockReqs=[];S.monarch=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';S.turn=3;0`);
  const c1=await h.add('Grizzly Bears'),c2=await h.add('Grizzly Bears');await h.add('Chief Engineer');
  h.js(`poolAdd('p1','C','',2);0`);
  const id=await h.add('Myr Superion','hand');
  const can=x=>h.js(`(()=>{const X=compute(S).X,c=Z('p1','hand')[0].card;PAYCTX={card:c};const r=payable('p1','{2}',0,X,'ALL','',${x});PAYCTX=null;return r.ok;})()`);
  h.log('réserve seule',can('[]'),'convocation de deux créatures',can(`[{uid:'${c1}',allow:'GC'},{uid:'${c2}',allow:'GC'}]`));
  h.js(`R=compute(S);openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${id}');0`);
  h.log('convocation proposée',h.js(`xCosts(pick).some(x=>x.kind==='convoke')`));
};
