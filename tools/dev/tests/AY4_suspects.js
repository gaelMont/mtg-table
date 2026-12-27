// 15 suspects Oracle après Sledge-Class Seedship : Smell Fear, Smelting Vat, Songbirds' Blessing, Steamcore Scholar, The Irencrag, Thicket Elemental, Tilonalli's Summoner, Twinning Staff, Sword-Point Diplomacy.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;for(const p of S.players){p.life=40;p.blessing=0;for(const z of ['library','hand','graveyard','exile'])for(const e of Z(p.id,z).slice())takeCard(e.id);}0`);
  const card=n=>h.js(`dbCard(${JSON.stringify(n)})`);
  const run=(n,acts,extra='')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:{controller:'p1',types:c.types,colors:c.colors||[],name:c.name,card:c},params:{},units:[{actions:${acts},parts:[],targets:[],targets2:[]}]};${extra}S.stack.push(so);resolveTop();render();return 0;`);
  const Qs=()=>JSON.parse(h.js(`pick&&pick.qs?JSON.stringify(pick.qs[pick.i]):'null'`));
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).sort().join()||'-'`);

  // Smell Fear : deuxième cible facultative
  h.log('Smell Fear, cible 2',await h.jsa(`const s=(await dbCard('Smell Fear')).spell;return s.target2.controller+' min '+s.minTargets2;`));

  // Smelting Vat : valeur de mana totale limitée à celle de l'artefact sacrifié
  for(const mv of ['Sol Ring','Gilded Lotus']){reset();
    await h.add('Gilded Lotus','library','p1');await h.add('Mind Stone','library','p1');await h.add('Sol Ring','library','p1');
    await run('Smelting Vat',`c.activations[0].actions`,`so.params={_cost:{mv:(await dbCard('${mv}')).mv}};`);
    const q=Qs();const pickC=n=>h.js(`answer(${JSON.stringify([q.opts.find(o=>o[1]===n)[0]])});0`);
    pickC('Gilded Lotus');h.log('  Vat, total maximal',q.sumMax,'| Gilded Lotus',Qs()?'refusé':'accepté');if(Qs())pickC('Sol Ring');
    for(let i=0;i<3&&Qs();i++)h.js(`answer(pick.qs[pick.i].opts?[]:'');0`);
    h.log('Vat, sacrifié',mv,': en jeu',h.js(`S.perms.map(p=>p.card.name).sort().join()||'-'`),'| bibliothèque',h.js(`Z('p1','library').length`));}

  // Songbirds' Blessing : facultatif, sinon en main
  for(const ch of ['yes','no','sans hôte']){reset();const host=ch==='sans hôte'?null:await h.add('Grizzly Bears','battlefield','p1');
    await h.add('Pacifism','library','p1');
    await run("Songbirds' Blessing",`c.abilities[1].do`);
    for(let i=0;i<3&&Qs();i++){const q=Qs();h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:ch)});0`);}
    h.log('Songbirds',ch,': en jeu',h.js(`S.perms.some(p=>p.card.name==='Pacifism')`),'| main',names('hand'));}

  // Steamcore Scholar : une seule carte à défausser si c'est un éphémère, un rituel ou une créature avec le vol
  for(const n of ['Shock','Wind Drake','Grizzly Bears']){reset();await h.add(n,'hand','p1');await h.add('Forest','library','p1');await h.add('Island','library','p1');
    await run('Steamcore Scholar',`c.abilities[2].do`);
    const q=Qs();h.log('Steamcore avec',n,': options',q?(q.a||q.opts||[]).map(x=>x[1]).join(' / ').slice(0,200):'aucune');}

  // The Irencrag : facultatif, renommé, équipement avec +3/+3 et équiper {3}
  reset();const u=await h.add('The Irencrag','battlefield','p1');
  h.log('Thicket may',await h.jsa(`return (await dbCard('Thicket Elemental')).abilities[1].may`),'| Irencrag may',await h.jsa(`return (await dbCard('The Irencrag')).abilities[0].may`));
  await h.jsa(`const c=await dbCard('The Irencrag');const so={controller:'p1',srcUid:'${u}',params:{},remembered:[],src:{name:c.name,controller:'p1'}};const a=c.abilities[0];S.stack.push({uid:'t1',kind:'trigger',name:c.name,text:'',controller:'p1',srcUid:'${u}',src:so.src,params:{},units:[{parts:a.parts,duration:'perm',affects:{self:1},actions:[],targets:[],targets2:[]}]});resolveTop();render();return 0;`);
  h.log('nom',h.js(`compute(S).X.objs['${u}'].name`),'| capacités',h.js(`(compute(S).X.objs['${u}'].abilities||[]).map(a=>a.kind+':'+(a.text||a.name||'').slice(0,30)).join(' ; ')`));

  // Tilonalli's Summoner : les jetons ne sont exilés que sans la bénédiction
  for(const b of [0,1]){reset();h.js(`P_('p1').blessing=${b};0`);
    await run("Tilonalli's Summoner",`c.abilities[2].do[0].then`,`so.params={X:2,xPaid:2};so.xPaid=2;`);
    for(let i=0;i<3&&Qs();i++){const q=Qs();h.js(`answer(${JSON.stringify((q.a||q.opts)[0][0])});0`);}
    const n=h.js(`S.perms.length`);h.js(`for(const d of (S.delayed||[]).splice(0))runActions(d.actions,{controller:'p1',srcUid:d.srcUid,params:{},remembered:d.remembered.slice(),name:d.name},compute(S).X,[],{},'dl');render();0`);
    h.log('Summoner bénédiction',b,': jetons',n,'->',h.js(`S.perms.length`));}

  // Twinning Staff : la copie ajoutée peut recevoir de nouvelles cibles
  reset();await h.add('Twinning Staff','battlefield','p1');
  await h.jsa(`const c=clone(await dbCard('Shock'));S.stack=[{uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:{controller:'p1',types:c.types,colors:['R'],name:c.name,card:c},params:{},units:[{...unitOf(c.spell,''),targets:['P:p2'],targets2:[]}]}];
    S.stack.push({uid:'t2',kind:'trigger',name:'Copie',text:'',controller:'p1',src:{controller:'p1',name:'Copie'},params:{},units:[{parts:[],actions:[{do:'copySpell',n:1,noNew:1}],targets:['S:s1'],targets2:[],tfilter:{stack:1}}]});resolveTop();render();return 0;`);
  let n=0;for(let i=0;i<4&&Qs();i++){n++;h.log('Staff question :',Qs().q);h.js(`answer('keep');0`);}
  h.log('Staff : copies',h.js(`S.stack.filter(x=>x.copy).length`),'questions',n);

  // Sword-Point Diplomacy : un adversaire quelconque paie
  reset();for(const x of ['Forest','Island','Swamp'])await h.add(x,'library','p1');
  h.js(`for(const o of opps('p1'))P_(o).life=2;const o=opps('p1');P_(o[o.length-1]).life=10;0`);
  await run('Sword-Point Diplomacy',`c.spell.actions`);
  if(h.js(`!!S.loop`)){h.js(`const L=S.loop;L.sel=[L.cards[0].id];0`);h.js(`loopStep('loopgo',{});0`);}
  h.log('Sword-Point : adversaires',h.js(`opps('p1').length`),'| exil',names('exile'),'| main',h.js(`Z('p1','hand').length`),'| PV',h.js(`opps('p1').map(o=>P_(o).life).join()`));
};
