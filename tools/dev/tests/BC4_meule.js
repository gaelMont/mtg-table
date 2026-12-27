// 701.17 : meuler comme coût (capacité de mana), par dragage (702.52a) ou « sacrifie à moins de meuler » émet l'événement (Zellix).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';pick=null;['p1','p2'].forEach(p=>{for(const z of ['library','graveyard','hand'])Z(p,z).length=0});0`);
  const n=()=>h.js(`S.perms.filter(p=>p.card.token).length`);
  const run=()=>h.js(`pushPending();for(let i=0;i<6&&S.stack.length;i++){resolveTop({});pushPending();render();}0`);
  const setup=async()=>{reset();await h.add('Zellix, Sanity Flayer');for(const c of ['Island','Island','Island','Island','Island','Island','Serra Angel','Grizzly Bears'])await h.add(c,'library');};
  await setup();const m=await h.add('Millikin');
  h.js(`S.perms.forEach(p=>{p.sick=false;p.enteredTurn=-1});render();doManaAb('${m}',R.X.objs['${m}'].abilities.findIndex(a=>a.kind==='mana'));render();document.querySelector('[data-act="manapay"]')?.click();0`);
  run();h.log('coût : cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()+' | dessus '+Z('p1','library')[0].card.name`),'jetons',n());
  await setup();const imp=await h.add('Stinkweed Imp','graveyard');
  h.js(`S._dredgeAns=['${imp}'];drawP('p1',1);0`);run();
  h.log('dragage : cimetière',h.js(`Z('p1','graveyard').length`),'main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`),'jetons',n());
  await setup();await h.add('Deep Spawn');
  h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();resolveTop({});render();0`);
  const q=h.js(`pick&&pick.qs?JSON.stringify(pick.qs[pick.i].opts||pick.qs[pick.i].a||[]):''`);h.log('question',q);
  h.js(`if(pick&&pick.qs){const k=pick.qs[0].key;pick=null;resolveTop({[k]:'paid'});}render();0`);
  run();h.log('à moins de : cimetière',h.js(`Z('p1','graveyard').length`),'jetons',n(),'Deep Spawn',h.js(`S.perms.some(p=>p.card.name==='Deep Spawn')`));
};
