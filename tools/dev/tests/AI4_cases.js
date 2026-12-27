// Deux « case » de runActions en double : la variante source/cible d'eachDamage et l'option engagé de returnExiledWith étaient capturées.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players)p.zones={hand:[],library:[],graveyard:[],exile:[]};render();0`);
  const g=await h.add('Grizzly Bears','battlefield','p1');const s=await h.add('Serra Angel','battlefield','p2');
  h.js(`const so={uid:'x',name:'Essai',controller:'p1',srcUid:'${g}',src:srcOfObj(R.X.objs['${g}']),remembered:[],params:{},ev:{}};const m=runActions([{do:'eachDamage',dmg:'self',to:'target',amt:'power'}],so,compute(S).X,['${s}'],{},'x');logm(m.join(' '));render();0`);
  h.log('blessures sur l\'Ange :',h.js(`S.perms.find(p=>p.uid==='${s}').damage`));
  const e=await h.add('Sol Ring','exile','p1');
  h.js(`Z('p1','exile')[0].exiledWith='${g}';const so2={uid:'y',name:'Essai',controller:'p1',srcUid:'${g}',src:srcOfObj(R.X.objs['${g}']),params:{},ev:{}};runActions([{do:'returnExiledWith',dest:'battlefield',tapped:1}],so2,compute(S).X,[],{},'y');render();0`);
  h.log('Sol Ring engagé :',h.js(`!!S.perms.find(p=>p.card.name==='Sol Ring')?.tapped`));
};
