// Hope of Ghirapur : cible seulement un joueur blessé au combat par elle ce tour-ci ; il ne peut plus lancer de sort non-créature jusqu'à ton prochain tour.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const w=await h.add('Hope of Ghirapur','battlefield','p1');
  const tgt=()=>h.js(`(()=>{const o=compute(S).X.objs['${w}'];return !!legalAny('P:p2',S.perms.find(x=>x.uid==='${w}').card.activations[0].target,{uid:'${w}',srcUid:'${w}',controller:'p1'},compute(S).X,'${w}').ok})()`);
  h.log('avant blessure, cible légale :',await tgt());
  h.js(`dealDmg(compute(S).X.objs['${w}'],'P:p2',1,false,compute(S).X);0`);
  h.log('blessure hors combat, cible légale :',await tgt());
  h.js(`dealDmg(compute(S).X.objs['${w}'],'P:p2',1,true,compute(S).X);0`);
  h.log('blessure de combat, cible légale :',await tgt());
  h.js(`const p=S.perms.find(x=>x.uid==='${w}');const e=p.card.activations[0];S.stack.push({uid:'so_h',kind:'ability',name:'Hope of Ghirapur',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:e});S.perms=S.perms.filter(x=>x.uid!=='${w}');resolveTop();0`);
  const can=(n,pid)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.active='${pid}';S.phase='main1';S.stack=[];pick={mode:'check',card:c,player:'${pid}',fromZone:'hand'};const t=timing(c,'${pid}','cast');pick=null;return t.L.some(x=>x[0]==='no'&&/Hope of Ghirapur/.test(x[1]))?'interdit':'permis'`);
  h.log('p2 éphémère :',await can('Lightning Bolt','p2'),'; p2 créature :',await can('Grizzly Bears','p2'),'; p1 éphémère :',await can('Lightning Bolt','p1'));
};
