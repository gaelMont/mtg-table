// Volrath's Curse : le bouton « sacrifier un permanent » ouvre le choix et ignore l'effet (116.2d)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const elf=await h.add('Llanowar Elves','battlefield','p1');
  await h.jsa(`const c=clone(await dbCard("Volrath's Curse"));const a=addPerm(c,'p2');a.attachedTo='${elf}';render();return a.uid`);
  const rock=await h.add('Ornithopter','battlefield','p1');
  h.js(`render();R.X=compute(S).X;const d=document.createElement('div');d.id='bi4';d.innerHTML=S.perms.map(p=>cardHTML(p)).join('');document.body.appendChild(d);0`);
  h.log('boutons :',h.js(`document.querySelectorAll('#bi4 [data-act="ignsac"]').length`),'|',h.js(`document.querySelector('#bi4 [data-act="ignsac"]')?.textContent`));
  h.js(`document.querySelector('#bi4 [data-act="ignsac"]').click();0`);
  h.log('choix ouvert :',h.js(`!!pick&&pick.qs[0].opts.map(o=>o[1]).join()`));
  h.js(`const d=pick.done;pick=null;d({sac:['${rock}']});render();0`);
  h.log('sacrifié :',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()`),'; bouton restant :',h.js(`cardHTML(S.perms.find(p=>p.card.name==="Volrath's Curse")).includes('ignsac')||cardHTML(S.perms.find(p=>p.uid==='${elf}')).includes('ignsac')`));
};
