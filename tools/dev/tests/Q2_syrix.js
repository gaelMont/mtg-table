// Syrix : carte de créature partie de ton cimetière ce tour-ci ; un autre Phénix qui meurt.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const s=await h.add('Syrix, Carrier of the Flame','battlefield','p1');
  const c=()=>h.js(`cond({stat:['gyCreLeft','GE',1]},compute(S).X,{controller:'p1'})`);
  const g=await h.add('Grizzly Bears','graveyard','p2');const i=await h.add('Lightning Bolt','graveyard','p1');
  h.js(`takeCard('${g}');takeCard('${i}');0`);h.log('carte adverse ou non-créature',c());
  const m=await h.add('Grizzly Bears','graveyard','p1');h.js(`takeCard('${m}');0`);h.log('ma carte de créature',c());
  h.js(`enterStep('end');S.pending[0].sel=['${s}'];S.pending[0].sel2=['P:p2'];pushPending();render();0`);
  h.js(`resolveTop();render();0`);h.log('PV p2 après la fin de tour',h.js(`P_('p2').life`));
  h.js(`S.ts.gyCreLeft={};S.pending=[];enterStep('end');0`);h.log('sans départ : déclenchements',h.js(`S.pending.length+S.stack.length`));
  // un autre Phénix meurt : Syrix au cimetière se déclenche ; un Phénix défaussé ne « meurt » pas
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.phase='main1';0`);await h.add('Syrix, Carrier of the Flame','graveyard','p1');
  const o=await h.add('Ashen Rider','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${o}').card.sub=['Phoenix'];render();removePerm('${o}','gy',compute(S).X);0`);
  h.log('Phénix mort :',h.js(`S.pending.map(t=>t.srcName).join(',')`));
};
