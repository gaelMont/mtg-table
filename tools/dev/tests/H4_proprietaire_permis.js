// Aerial Extortionist : le propriétaire (pas le contrôleur) peut relancer la carte exilée ; pioche si un autre lance hors de sa main.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';0`);
  const x=await h.add('Aerial Extortionist');const v=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${v}').controller='p1';render();0`);
  await h.jsa(`const c=S.perms.find(p=>p.uid==='${x}').card;const a=c.abilities.find(a=>a.do);S.stack.push({uid:'ex',kind:'ability',name:c.name,text:a.text,card:c,controller:'p1',srcUid:'${x}',perm:null,units:[{...unitOf({actions:a.do,target:a.target},''),targets:['${v}']}],params:{},forced:false});resolveTop();return 1`);
  h.log(h.js(`'exil p2='+Z('p2','exile').map(e=>e.card.name).join()+' permission='+S.emblems.map(e=>e.controller).join()`));
  const run=()=>h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  const cast=(p,from)=>{const m=h.js(`Z('p1','hand').length`);h.js(`emit({type:'cast',player:'${p}',fromZone:'${from}',card:{name:'x',types:['Sorcery'],cost:'{1}',mv:1},obj:{uid:'card',name:'x',types:['Sorcery'],sub:[],super:[],colors:[],controller:'${p}',castBy:'${p}',castFrom:'${from}'}},compute(S).X);0`);run();return h.js(`Z('p1','hand').length`)-m;};
  h.log('adversaire depuis la main :',cast('p2','hand'),'; depuis l\'exil :',cast('p2','exile'),'; moi depuis l\'exil :',cast('p1','exile'));
};
