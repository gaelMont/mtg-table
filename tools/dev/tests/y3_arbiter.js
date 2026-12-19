// Leonin Arbiter : personne ne cherche, sauf en payant {2} (valable jusqu'à la fin du tour, 701.23)
module.exports=async(W,h)=>{
  const run=async(label,ans,twice)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.searchIgnore={};for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.active='p1';S.phase='main1';0`);
    await h.add('Leonin Arbiter','battlefield','p2');
    await h.add('Plains','battlefield','p1');await h.add('Plains','battlefield','p1');
    await h.add('Island','library','p1');await h.add('Swamp','library','p1');
    await h.add('Demonic Tutor','hand','p1');if(twice)await h.add('Demonic Tutor','hand','p1');
    const cast=()=>{h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Demonic Tutor");S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});takeCard(e.id);resolveTop();0`);
      h.js(`let g=0;while(pick&&g++<6){const q=pick.qs[pick.i];const o=q.opts.find(x=>x[0]==='${ans}')||q.opts[0];answer([o[0]]);}pushPending();for(let i=0;i<3&&S.stack.length;i++){resolveTop();let g=0;while(pick&&g++<6){const q=pick.qs[pick.i];const o=q.opts.find(x=>x[0]==='${ans}')||q.opts[0];answer([o[0]]);}pushPending();}0`);};
    cast();
    const a1=h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'vide'`);
    let a2='';if(twice){cast();a2=' ; 2e : '+h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'vide'`);}
    h.log(label,': main',a1+a2,'; Plaines engagées',h.js(`S.perms.filter(p=>p.controller==='p1'&&p.tapped).length`));
  };
  await run('refus','no',false);
  await run('paiement','yes',false);
  await run('paiement puis 2e recherche gratuite','yes',true);
  h.js(`S.perms=[];S.searchIgnore={};0`);
};
