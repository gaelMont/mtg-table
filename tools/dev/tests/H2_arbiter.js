// Angelic Arbiter : adversaire qui a lancé un sort ne peut pas attaquer ; qui a attaqué ne peut pas lancer de sort (508.1c, 101.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p2';S.phase='main1';S.ts.spells={};S.ts.attackedBy={};0`);
  await h.add('Angelic Arbiter','battlefield','p1');
  const c=await h.add('Grizzly Bears','battlefield','p2');
  const mine=await h.add('Grizzly Bears','battlefield','p1');
  const att=(u)=>h.js(`(()=>{const X=compute(S).X;const p=S.perms.find(x=>x.uid==='${u}');p.sick=false;return canAttack(p,X.objs['${u}'],X).some(s=>s.includes('Angelic'))})()`);
  h.log('sans sort, bloqué :',att(c));
  h.js(`S.ts.spells={p1:1,p2:1};0`);
  h.log('après un sort, adversaire bloqué :',att(c),'; contrôleur bloqué :',att(mine));
  const sp=await h.add('Grizzly Bears','hand','p2');
  const cast=()=>h.js(`(()=>{render();const card=Z('p2','hand')[0].card;pick={card,player:'p2',kind:'cast',sel:{}};return timing(card,'p2','cast').L.some(l=>l[1].includes('Angelic'))})()`);
  h.log('sort interdit avant attaque :',await cast());
  h.js(`S.ts.attackedBy={p2:true};render();0`);
  h.log('après attaque :',await cast());
};
