// Recherche dans une branche de coût facultatif (unlessPay) sans « ask » : le choix est demandé à la résolution (118.12, 701.23).
module.exports=async(W,h)=>{
  for(const paie of ['notpaid','paid:p2']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;for(const p of S.players){for(const z of ['hand','graveyard','library'])p.zones[z].length=0;}S.active='p1';S.phase='main1';0`);
    for(let i=0;i<4;i++)await h.add('Swamp','battlefield','p2');for(const n of ['Mountain','Grizzly Bears'])await h.add(n,'library','p1');
    const c=await h.add('Rhystic Tutor','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.autopay=false;render();doStack();resolveTop();0`);
    let g=0;const vus=[];while(h.js(`!!pick&&!!pick.qs`)&&g++<5){const q=h.js(`pick.qs[pick.i]`);const k=q.key.split(':')[0];vus.push(k);h.js(k==='u'?`answer('${paie}')`:`answer([pick.qs[pick.i].opts.find(o=>o[1].startsWith('Grizzly'))[0]])`);}
    h.log(paie,'| questions',vus.join(),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join()||'vide'`));
  }
};
