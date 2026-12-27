// Choix imbriqués sous un coût facultatif : demandés à la résolution, après la réponse au paiement (118.12, 608.2d).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='upkeep';for(const p of S.players)for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;0`);
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).join()||'-'`);
  const run=async(label,acts,prep,etat)=>{
    reset();await prep();
    h.js(`(()=>{const c={name:'Essai',types:['Enchantment'],cov:'full',abilities:[{kind:'triggered',text:'essai',on:{event:'step',step:'upkeep',who:'you'},do:[{do:'unlessPay',payer:'you',cost:'{9}',then:${JSON.stringify(acts)}}]}]};addPerm(c,'p1',{});render();enterStep('upkeep');pushPending();})();0`);
    const vus=[];
    for(let i=0;i<12&&h.js(`!!(S.stack.length||S.pending.length||pick)`);i++){
      if(h.js(`!!pick&&!!pick.qs`)){const q=h.js(`pick.qs[pick.i]`);vus.push(q.key.split(':')[0]);const r=q.key.startsWith('u:')?'notpaid':q.opts?q.opts.slice(-(q.pickN||1)).map(o=>o[0]):q.a[q.a.length-1][0];h.js(`answer(${JSON.stringify(r)});0`);}
      else if(h.js(`!!pick`))h.js(`doStack();0`);else if(h.js(`S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}
    h.log(label,'| questions',vus.join(),'|',etat());
  };
  const hand=async()=>{await h.add('Shock','hand');await h.add('Opt','hand');};
  const lib=async()=>{await h.add('Forest','library');await h.add('Island','library');await h.add('Swamp','library');};
  await run('défausse',[{do:'discard',who:'you',n:1,mode:'choose'}],hand,()=>'main '+names('hand'));
  await run('sacrifice',[{do:'sacrifice',who:'you',n:1,filter:{types:['Creature']}}],async()=>{await h.add('Grizzly Bears');await h.add('Llanowar Elves');},()=>'reste '+h.js(`S.perms.map(p=>p.card.name).join()`));
  await run('regard',[{do:'scry',who:'you',n:2}],lib,()=>'biblio '+names('library'));
  await run('surveillance',[{do:'surveil',who:'you',n:2}],lib,()=>'biblio '+names('library')+' cimetière '+names('graveyard'));
  await run('paramètre puis choix',[{do:'chooseParam',param:'chosenPlayer',kind:'player'},{do:'chooseCard',who:'chosenPlayer',filter:{types:['Creature'],controller:'you'},n:1}],async()=>{for(const p of ['p1','p2']){await h.add('Grizzly Bears','battlefield',p);await h.add('Llanowar Elves','battlefield',p);}},()=>'-');
  await run('permanent',[{do:'choosePerm',who:'you',filter:{types:['Creature']},n:1,min:1,dest:'hand'}],async()=>{await h.add('Grizzly Bears');await h.add('Llanowar Elves');},()=>'main '+names('hand'));
  await run('fouille',[{do:'dig',who:'you',n:2,take:1,dest:'hand',rest:'top',filter:{}}],lib,()=>'main '+names('hand'));
};
