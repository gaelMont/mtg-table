// Dovin Baan (-3/-0 jusqu'au prochain tour, emblème de dégagement limité), Dodecapod, Doctor Doom.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p1';S.phase='main1';pick=null;for(const p of S.players){p.life=40;p.zones.hand.length=0;p.zones.graveyard.length=0;}0`);
  const answerAll=()=>{let g=0;while(h.js(`!!pick&&!!pick.qs`)&&g++<9){const q=h.js(`pick.qs[pick.i]`);h.js(q.opts?`answer(${JSON.stringify(q.opts.slice(0,q.pickN||1).map(o=>o[0]))})`:`answer('yes')`);}};
  reset();
  const d=await h.add('Dovin Baan');const g=await h.add('Llanowar Elves','battlefield','p2');
  h.js(`openCheck(null,null,'ability','${d}',0);pick.sel={'0':['${g}']};render();doStack();resolveTop();0`);
  const vu=()=>h.js(`render();(()=>{const o=R.X.objs['${g}'];return 'F/E '+o.p+'/'+o.t+' capacités bloquées '+!!actBlocked(o,'p2',R.X,true,{})})()`);
  h.log('Dovin +1 |',vu());
  h.js(`S.active='p2';enterStep('end');0`);h.log('tour adverse |',vu());
  h.js(`S.active='p1';S.effects=S.effects.filter(e=>!(e.duration==='ynext'&&S.active===e.controller));0`);
  h.js(`S.perms.find(p=>p.uid==='${d}').counters.loyalty=8;S.perms.find(p=>p.uid==='${d}').loyUsed=0;delete S.perms.find(p=>p.uid==='${d}').loyTurn;S.turn++;S.phase='main1';openCheck(null,null,'ability','${d}',2);render();doStack();resolveTop();0`);
  for(const n of ['Grizzly Bears','Colossal Dreadmaw','Island']){const u=await h.add(n,'battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${u}').tapped=true;0`);}
  h.js(`S.perms.find(p=>p.uid==='${g}').tapped=true;S.active='p2';render();enterStep('untap');0`);answerAll();
  h.log('emblème |',h.js(`S.emblems.map(e=>e.name).join(',')`),'| dégagés chez p2',h.js(`S.perms.filter(p=>p.controller!=='p1'&&!p.tapped).length`),'engagés',h.js(`S.perms.filter(p=>p.tapped).length`));

  for(const caster of ['p2','p1']){reset();
    await h.add('Doubling Season','battlefield','p1');await h.add('Dodecapod','hand','p1');const r=await h.add('Mind Rot','hand',caster);
    h.js(`S.active='${caster}';openCheck(Z('${caster}','hand').find(x=>x.id==='${r}').card,'${caster}','cast',null,null,'${r}');pick.sel={'0':['P:p1']};doStack();resolveTop();0`);answerAll();
    h.log('Dodecapod, défausse par',caster,'|',h.js(`S.perms.filter(p=>p.card.name==='Dodecapod').map(p=>'en jeu avec '+(p.counters['+1/+1']||0)).join()||'cimetière '+Z('p1','graveyard').some(e=>e.card.name==='Dodecapod')`));}

  const run=()=>{let k=0;h.js(`pushPending();0`);answerAll();while(h.js(`S.stack.length`)&&k++<9){h.js(`resolveTop();0`);answerAll();h.js(`pushPending();0`);}};
  reset();await h.add('Doctor Doom, King of Latveria');await h.add('Island','hand','p1');await h.add('Swamp','hand','p1');
  let r=await h.add('Mind Rot','hand','p2');
  h.js(`S.active='p2';openCheck(Z('p2','hand').find(x=>x.id==='${r}').card,'p2','cast',null,null,'${r}');pick.sel={'0':['P:p1']};doStack();resolveTop();0`);answerAll();run();
  h.log('Doom, deux terrains en une défausse | vie adverse',h.js(`P_('p2').life`),'| moi',h.js(`P_('p1').life`));
  for(const top of ['Mountain','Grizzly Bears']){
    reset();const doom=await h.add('Doctor Doom, King of Latveria');
    h.js(`Z('p1','library').length=0;0`);await h.add(top,'library','p1');
    h.js(`enterStep('bcombat');pushPending();0`);
    if(h.js(`!!pick&&!pick.qs`))h.js(`pick.sel={'0':['${doom}']};render();doStack();0`);
    run();
    h.log('Doom au combat,',top,'| vie adverse',h.js(`P_('p2').life`),'| marqueurs',h.js(`S.perms.find(p=>p.uid==='${doom}').counters['+1/+1']||0`),'| menace',h.js(`render();JSON.stringify(R.X.objs['${doom}'].abilities).includes('Menace')`));
  }
};
