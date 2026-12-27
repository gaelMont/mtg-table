// Chaotic Transformation : commandant exilé (retour proposé en zone de commandement, 903.9a) et Aura révélée (hôte choisi, 303.4f).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'library').length=0;});0`);
  const cmd=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${cmd}');p.card={...p.card,isCommander:true};0`);
  const ench=await h.add('Glorious Anthem','battlefield','p2');
  await h.add('Memnite','battlefield','p2');await h.add('Ornithopter','battlefield','p2');
  await h.add('Colossal Dreadmaw','library','p1');await h.add('Pacifism','library','p2');
  const id=await h.add('Chaotic Transformation','hand','p1');
  h.js(`pick=null;openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');pick.sel={1:['${cmd}'],2:['${ench}']};render();pick.valid=false;doStack();resolveTop();0`);
  let n=0;while(n++<6&&h.js(`!!(pick&&pick.qs)`)){const q=h.js(`JSON.stringify(pick.qs[pick.i])`);const o=JSON.parse(q);h.log('question :',o.q,'|',(o.opts||[]).map(x=>x[1]).join(', '));h.js(`answer(${JSON.stringify(o.opts?[o.opts[o.opts.length-1][0]]:'yes')})`);}
  h.js(`render();0`);
  h.log('bataille :',h.js(`S.perms.map(p=>p.card.name+(p.attachedTo?' sur '+R.X.objs[p.attachedTo]?.name:'')).join(', ')`));
  h.log('retour du commandant proposé :',h.js(`!!document.querySelector('[data-act="cmdret"]')`),'| exil p1 :',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`));
};
