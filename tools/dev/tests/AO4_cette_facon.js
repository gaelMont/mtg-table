module.exports=async(W,h)=>{
// « de cette façon » après un dig : Trésors de Dihada, blessures de Dragonhawk, mise en jeu de Xenagos
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];pick=null;S.phase='main1';S.active='p1';for(const p of ['p1','p2'])for(const z of ['hand','graveyard','exile','library'])for(const e of [...Z(p,z)])takeCard(e.id);P_('p1').life=20;P_('p2').life=20;render();0`);
  const drain=()=>{let n=0;while(n++<20&&h.js(`!!(S.stack.length||S.pending.length||pick)`)){
    if(h.js(`!!pick`)){const m=h.js(`pick.mode`);if(m!=='choice'){h.js(`render();doStack();0`);if(h.js(`!!pick`)){h.log('bloqué',m);h.js(`pick=null;0`);}continue;}
      const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a||[];const v=q.pickN>1?o.slice(0,q.pickN).map(x=>x[0]):(o[0]?.[0]??'yes');h.js(`answer(${JSON.stringify(v)});0`);}
    else if(h.js(`!!S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}h.js(`render();0`);};
  const zone=(z,p='p1')=>h.js(`Z('${p}','${z}').map(x=>x.card.name).join(',')`);
  const tok=()=>h.js(`S.perms.map(p=>p.card.name).join(',')`);
  reset();const d=await h.add('Dihada, Binder of Wills');for(const n of ['Forest','Grizzly Bears','Isamaru, Hound of Konda','Hill Giant','Island'])await h.add(n,'library');
  h.js(`openCheck(null,null,'ability','${d}',1);render();doStack();0`);drain();h.log('Dihada main',zone('hand'),'| cim',zone('graveyard'),'| bf',tok());
  reset();await h.add('Forest','library');await h.add('Hill Giant','library');await h.add('Lightning Bolt','library');const c=await h.add('Colossal Dreadmaw');const dh=await h.add('Dragonhawk, Fate\'s Tempest');
  h.js(`emit({type:'etb',uid:'${dh}'},compute(S).X);0`);drain();h.log('Dragonhawk exil',zone('exile'));
  h.js(`S.phase='end';fireDelayed('end');0`);drain();h.log('PV p2',h.js(`P_('p2').life`));
  reset();const x=await h.add('Xenagos, the Reveler');h.js(`S.perms.find(p=>p.uid==='${x}').counters.loyalty=8;0`);for(const n of ['Lightning Bolt','Forest','Grizzly Bears','Shock','Island','Hill Giant','Opt'])await h.add(n,'library');
  h.js(`openCheck(null,null,'ability','${x}',2);render();doStack();0`);drain();h.log('Xenagos bf',tok(),'| exil',zone('exile'));
};
