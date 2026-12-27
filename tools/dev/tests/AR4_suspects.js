// suspects d'oracle (Orcus à Tocasia) + March of the Machines, Mox Diamond, Okk, Orcish Conscripts
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;S.mpool={};atkSel={};for(const p of S.players){p.life=20;for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;}for(let i=0;i<8;i++){putCard('p1','library',{name:'Island',types:['Land']});putCard('p2','library',{name:'Island',types:['Land']});}0`);
  const add=async(n,pid='p1',z='battlefield')=>{const u=await h.add(n,z,pid);if(z==='battlefield')h.js(`S.perms.find(p=>p.uid==='${u}').enteredTurn=0;render();0`);return u;};
  const n=z=>h.js(`Z('p1','${z}').length`);
  const answerAll=ch=>{for(let g=0;g<8&&h.js(`!!pick&&!!pick.qs`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(ch(q))});0`);}};
  const yn=v=>q=>q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):v;
  const cast=async(name)=>{const a=await add(name,'p1','hand');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${a}').card,'p1','cast',null,null,'${a}');pick.autopay=false;`+(name==='Shed Weakness'?`pick.sel={'0':[S.perms[0].uid]};`:'')+`render();doStack();resolveTop();0`);};
  for(const v of ['yes','no']){
    reset();await cast('Summon Undead');answerAll(yn(v));h.log('Summon Undead',v,': cimetière',n('graveyard'),'bibliothèque',n('library'));
    reset();await add('Grizzly Bears');h.js(`S.perms[0].counters={'-1/-1':1};0`);await cast('Shed Weakness');answerAll(yn(v));h.log('Shed Weakness',v,': marqueurs -1/-1',h.js(`S.perms[0].counters['-1/-1']||0`));
  }
  const sat=require('../../cards/Satsuki, the Living Lore.json').abilities[0];h.log('Satsuki : modes min/max',sat.chooseDyn.min,sat.chooseDyn.max);
  // Orcus : valeur de mana totale X des cibles de retour
  reset();const g=await add('Grizzly Bears','p1','graveyard'),d=await add('Colossal Dreadmaw','p1','graveyard'),e=await add('Llanowar Elves','p1','graveyard');
  const o=await add('Orcus, Prince of Undeath');h.js(`S.perms[0].x=3;emit({type:'etb',uid:'${o}'},compute(S).X);const t=S.pending[0];t.mode=1;t.modeSet=[1];t.sel=['Z:${d}','Z:${g}','Z:${e}'];pushPending();0`);
h.log('Orcus X=3 : cibles',h.js(`JSON.stringify((S.stack[0]?.units[0].targets||[]).map(x=>locate(x.slice(2)).e.card.name))`));
  reset();const a1=await add('Colossal Dreadmaw','p1','graveyard');const T=require('../../cards/Tocasia, Dig Site Mentor.json').zoneActs[0].target;
  h.log('Tocasia : plafond',T.tc.sumMvMax,'; refus au-delà',h.js(`!!tcWhy({sumMvMax:10},['Z:${a1}','Z:${a1}'],[],[],R.X)`));
  reset();const pu=await add('Puppet Strings','p1');h.log('Puppet Strings, Serum Powder :',h.js(`/may tap or untap/i.test(S.perms[0].card.oracle)`),(await h.jsa(`return (await dbCard('Serum Powder')).cov`)));
  // March of the Machines
  reset();await add('Sol Ring');await add('Thran Dynamo');await add('March of the Machines','p2');
  h.log('March :',h.js(`render();S.perms.slice(0,2).map(p=>{const o=R.X.objs[p.uid];return o.name+' '+o.types.join(' ')+' '+o.p+'/'+o.t;}).join(' ; ')`));
  // Mox Diamond : terrain défaussé pour qu'il arrive
  reset();await add('Forest','p1','hand');await h.jsa(`const c=await dbCard('Mox Diamond');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});enterWithChoices(p,compute(S).X);render();return 0`);
  answerAll(q=>[q.opts[0][0]]);h.log('Mox Diamond :',h.js(`S.perms.map(p=>p.card.name).join()`),'cimetière',n('graveyard'));
  // Okk et Orcish Conscripts à l'attaque
  const issues=async(noms,att)=>{reset();h.js(`S.phase='combat';0`);const U=[];for(const x of noms)U.push(await add(x));return h.js(`(()=>{atkSel={};${JSON.stringify(att)}.forEach(i=>atkSel[${JSON.stringify(U)}[i]]='p2');render();return attackIssues(R.X).length?'illégale':'légale';})()`);};
  h.log('Okk seul :',await issues(['Okk','Grizzly Bears'],[0]),'| avec un 2/2 :',await issues(['Okk','Grizzly Bears'],[0,1]),'| avec un 6/6 :',await issues(['Okk','Colossal Dreadmaw'],[0,1]));
  h.log('Conscripts à deux :',await issues(['Orcish Conscripts','Grizzly Bears'],[0,1]),'| à trois :',await issues(['Orcish Conscripts','Grizzly Bears','Grizzly Bears'],[0,1,2]));
};
