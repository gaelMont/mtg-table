// Rachat / rebond face à une redirection de cimetière (Rest in Peace, Leyline of the Void) : le contrôleur choisit (616.1)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={drawn:{},spells:{},lifeGained:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  for(const [rip,own,flag,ch] of [['Rest in Peace','p1','buyback','h'],['Rest in Peace','p1','buyback','g'],['Leyline of the Void','p2','rebound','r'],['Leyline of the Void','p2','rebound','g'],['Rest in Peace','p1','','']]){
    reset();await h.add(rip,'battlefield',own);const bear=await h.add('Grizzly Bears','battlefield','p1');
    await h.jsa(`const c=clone(await dbCard('Giant Growth'));c.rebound=${flag==='rebound'};const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${bear}'],targets2:[]}],params:{},fromZone:'hand',fromHand:true,buyback:${flag==='buyback'}};S.stack.push(so);resolveTop();return 0`);
    const q=h.js(`pick&&pick.mode==='choice'?pick.qs[pick.i].a.map(x=>x[0]).join():'aucun'`);
    if(q!=='aucun')h.js(`answer('${ch}');0`);
    h.log(rip,flag||'seul',ch,'choix',q,'| main',h.js(`Z('p1','hand').length`),'exil',h.js(`Z('p1','exile').length`),'rebond',h.js(`Z('p1','exile').filter(e=>e.rebound).length`),'cim',h.js(`Z('p1','graveyard').length`));
  }
};
