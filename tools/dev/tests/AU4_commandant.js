// 903.9b : le choix (zone de commandement) se fait au moment du déplacement, avant le mélange (Campfire, renvoi en main).
module.exports=async(W,h)=>{
  const setup=()=>h.js(`S.players.forEach(p=>{p.drewEmpty=false;p.lost=false;});S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'command').length=0;Z(p.id,'graveyard').length=0;}0`);
  const zones=()=>h.js(`['hand','library','command','graveyard'].map(z=>z+'='+Z('p1',z).map(e=>e.card.name+(e.cmdPrompt?'(?)':'')).sort().join(',')).join(' ; ')`);
  for(const rep of ['cmd','stay']){
    setup();
    const u=await h.add('Grizzly Bears','battlefield','p1');
    h.js(`const p=S.perms.find(x=>x.uid==='${u}');p.card={...p.card,isCommander:true};0`);
    h.js(`S.stack.push({uid:'sb',kind:'spell',name:'Renvoi puis mélange',text:'',card:{name:'Renvoi',types:['Instant']},controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:['Instant']},units:[{parts:[],actions:[{do:'bounce'},{do:'zoneAll',from:['hand'],who:'you',dest:'library',shuffle:1},{do:'draw',who:'you',n:1}],targets:['${u}'],targets2:[],tfilter:null}],params:{},forced:true});resolveTop();0`);
    const q=h.js(`pick&&pick.qs?pick.qs[pick.i].q:'aucune question'`);
    h.log(rep,'question :',q);h.log('avant réponse :',zones());
    let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<4)h.js(`answer(['${rep}'])`);
    h.log('après :',zones());
  }
  // Campfire : commandant de la zone de commandement et du cimetière vers la main
  setup();
  const a=await h.add('Grizzly Bears','graveyard','p1');
  h.js(`const l=locate('${a}');l.e.card.isCommander=true;delete l.e.cmdPrompt;0`);
  await h.jsa(`const c=await dbCard('Campfire');S.stack.push({uid:'sc',kind:'spell',name:'Campfire',text:'',card:{name:'Campfire',types:['Instant']},controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:['Instant']},units:[{parts:[],actions:clone(c.activations[1].actions),targets:[]}],params:{},forced:true});resolveTop();return 1`);
  let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<4)h.js(`answer(['cmd'])`);
  h.log('Campfire :',zones());
  // hors résolution : proposition après coup conservée
  setup();await h.add('Grizzly Bears','hand','p1');
  h.js(`const e=Z('p1','hand')[0];e.card.isCommander=true;takeCard(e.id);putCard('p1','library',e);0`);
  h.log('hors résolution :',zones());
};
