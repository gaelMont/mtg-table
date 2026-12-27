// Options « late » : le « you may » (ou « up to ») permet de ne rien prendre, même avec une seule carte.
module.exports=async(W,h)=>{
  for(const n of ['Corpse Churn','Liliana, the Last Hope','Kaya, Spirits\' Justice','Technomancer','Summon Undead']){
    const c=await h.jsa(`const c=await dbCard(${JSON.stringify(n)});const L=[];(function w(x){if(Array.isArray(x))x.forEach(w);else if(x&&typeof x==='object'){if(x.late&&x.do==='chooseFromZone')L.push(x.optional?'facultatif':'obligatoire');Object.values(x).forEach(w);}})(c);return L.join()`);
    h.log(n,':',c);
  }
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};S.combat=null;S.blockReqs=[];S.monarch=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';S.turn=3;0`);
  const cc=await h.add('Corpse Churn','hand');await h.add('Grizzly Bears','graveyard');
  for(let i=0;i<3;i++)await h.add('Forest','library');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${cc}');pick.force=true;pick.valid=false;doStack();resolveTop();0`);
  h.log('question',h.js(`pick&&pick.qs[pick.i].pickMin`));
  h.js(`answer([]);0`);
  h.log('main',h.js(`Z('p1','hand').length`),'cimetière',h.js(`Z('p1','graveyard').length`));
};
