// Wand of Wonder, Wan Shi Tong et Wall of Corpses.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.loop=null;S.combat={attackers:{},blockers:{}};S.active='p1';S.phase='main1';for(const p of S.players){for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;p.life=20;}0`);
  const run=`(()=>{let g=0;while(pick&&g++<8){const q=pick.qs[pick.i];answer(q.pickN?[q.opts[0][0]]:['0']);}})();`;
  const activate=(uid,tgt)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');const a=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,controller:p.controller,srcUid:p.uid,src:p.card,units:[{parts:[],actions:a.actions,targets:${tgt?`['${tgt}']`:'[]'},targets2:[],target:a.target}],params:{},thisAb:a});})();0`);
  // Wand of Wonder : d20 forcé à 1, 10 puis 20
  for(const v of [1,10,20]){
    reset();
    const w=await h.add('Wand of Wonder');
    for(const p of ['p2','p3','p4']){await h.add('Grizzly Bears','library',p);await h.add('Lightning Bolt','library',p);await h.add('Plains','library',p);}
    h.js(`window._rn=window._rn||rollN;rollN=()=>[${v}];0`);
    activate(w);h.js(`resolveTop();${run}0`);
    h.log('d20',v,': exil',h.js(`S.players.slice(1).map(p=>Z(p.id,'exile').map(e=>e.card.name).join()).join('/')`),'; biblio',h.js(`S.players.slice(1).map(p=>Z(p.id,'library').length).join('/')`),'; lançables',h.js(`S.loop?S.loop.castable.length+' onceCast='+S.loop.onceCast+' n='+(S.loop.n||1):'aucun'`));
    h.js(`for(let i=0;i<3&&S.loop?.castable?.length;i++)tamiyoCast(S.loop.castable[0]);0`);
    h.log('  après lancements : restants',h.js(`S.loop?.castable?.length||0`),'; lancés',h.js(`S.loop?.castCards?.length||0`));
  }
  // vrai lancement de la carte adverse pendant la résolution
  reset();h.js(`rollN=()=>[1];0`);
  const w2=await h.add('Wand of Wonder');await h.add('Lightning Bolt','library','p2');
  activate(w2);h.js(`resolveTop();${run}0`);h.log('après résolution, pile :',h.js(`S.stack.length`),'; fenêtre :',h.js(`S.loop?.kind`));
  h.js(`(()=>{const l=locate(S.loop.castable[0]);openCheck(l.e.card,'p1','cast',null,null,l.e.id);pick.sel={0:['P:p2']};doStack();})();0`);
  h.log('pile :',h.js(`S.stack.map(t=>t.name+' '+t.controller).join(' | ')||'vide'`),'; fenêtre :',h.js(`S.loop?.kind||'fermée'`));
  h.js(`render();document.querySelector('[data-act="loopstop"]').click();0`);
  h.log('fin de résolution, pile :',h.js(`S.stack.map(t=>t.name).join(' | ')`),'; fenêtre :',h.js(`S.loop?.kind||'fermée'`));
  h.js(`rollN=window._rn;0`);
  // Wan Shi Tong : recherche d'un adversaire, puis la sienne
  reset();
  const s=await h.add('Wan Shi Tong, Librarian');
  for(const p of ['p1','p2'])for(let i=0;i<3;i++)await h.add('Plains','library',p);
  for(const p of ['p2','p1']){
    h.js(`emit({type:'searched',player:'${p}',owner:'${p}'},compute(S).X);pushPending();if(S.stack.length)resolveTop();0`);
    h.log('recherche',p,': marqueurs',h.js(`JSON.stringify(S.perms.find(x=>x.uid==='${s}').counters||{})`),'; main p1',h.js(`Z('p1','hand').length`));
  }
  h.js(`emit({type:'searched',player:'p2',owner:'p1'},compute(S).X);pushPending();0`);
  h.log('p2 fouille chez p1 : déclenchements',h.js(`S.stack.length`));
  // Wall of Corpses : détruit seulement la créature qu'il bloque, même après son sacrifice
  reset();
  const wl=await h.add('Wall of Corpses'),a=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Llanowar Elves','battlefield','p2');
  h.js(`S.combat={attackers:{'${a}':'p1','${b}':'p1'},blockers:{'${wl}':'${a}'}};render();0`);
  const ok=u=>h.js(`!!match(compute(S).X.objs['${u}'],S.perms.find(x=>x.uid==='${wl}').card.activations[0].target,compute(S).X,{controller:'p1',src:'${wl}'})`);
  h.log('cibles : bloquée',ok(a),'; non bloquée',ok(b));
  activate(wl,a);h.js(`removePerm('${wl}','gy',compute(S).X,{sac:1});resolveTop();render();0`);
  h.log('champ :',h.js(`S.perms.map(p=>p.card.name).join(', ')`));
};
