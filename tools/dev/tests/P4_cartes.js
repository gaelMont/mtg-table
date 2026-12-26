// Surging (ondulation 702.60a), Temple Altisaur, Tekuthal, Tenuous Truce.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.active='p1';S.phase='main1';S.turn=5;S.players.forEach(p=>{p.lost=false;p.life=40});for(const q of ['p1','p2']){Z(q,'library').length=0;Z(q,'hand').length=0;}0`);
  for(const n of ['Surging Flame','Surging Dementia','Surging Sentinels','Surging Might','Surging Aether']){
    reset();await h.add('Grizzly Bears','battlefield','p2');await h.add('Island','library','p1');await h.add(n,'library','p1');
    h.js(`const L=Z('p1','library');L.reverse();0`);const c=await h.add(n,'hand','p1');
    h.js(`const l=locate('${c}');openCheck(l.e.card,'p1','cast',null,null,'${c}');pick.autopay=false;render();if(pick.qs){}doStack();pushPending();render();0`);
    const before=h.js(`S.stack.map(s=>s.name).join(' | ')`);
    h.js(`if(pick){}resolveTop();render();if(pick?.qs){const d=pick;d.A[d.qs[d.i].key]=['y'];const done=d.done;pick=null;done(d.A);render();}0`);
    h.log(n,'| pile',before,'| lançables',h.js(`S.loop?S.loop.castable.length:'aucune'`));
    h.js(`if(S.loop)loopStep('loopstop',{});pick=null;0`);
  }
  reset();
  const a=await h.add('Temple Altisaur','battlefield','p1'),r=await h.add('Colossal Dreadmaw','battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p1'),o=await h.add('Colossal Dreadmaw','battlefield','p2');
  h.js(`for(const u of ['${a}','${r}','${b}','${o}'])dealDmg({name:'Source',controller:'p2',colors:[],types:[],kws:[]},u,3,false,compute(S).X);0`);
  h.log('blessures',h.js(`['${a}','${r}','${b}','${o}'].map(u=>S.perms.find(p=>p.uid===u)?.damage||0).join(' ')`));
  reset();await h.add('Tekuthal, Inquiry Dominus','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.pending=[];S.perms.find(p=>p.uid==='${g}').counters={'+1/+1':1};P_('p2').poison=1;S.stack=[{uid:'s1',kind:'ability',name:'Test',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'Test',kws:[]},sel:[],units:[{actions:[{do:'proliferate'}],parts:[],targets:[]}]}];resolveTop();render();if(pick?.qs){const d=pick;for(const q of d.qs)d.A[q.key]=q.pre;pick=null;resolveTop(d.A);render();}0`);
  h.log('prolifère',h.js(`S.perms.find(p=>p.uid==='${g}').counters['+1/+1']`),'poison',h.js(`P_('p2').poison`));
  const truce=async()=>{reset();const t=await h.jsa(`const p=addPerm(clone(await dbCard('Tenuous Truce')),'p1',{attachedTo:'P:p2',enteredTurn:0});return p.uid;`);h.js(`for(const q of ['p1','p2'])P_(q).poison=0;0`);for(const q of ['p1','p2'])for(let i=0;i<3;i++)await h.add('Island','library',q);return t;};
  let t=await truce();
  h.js(`S.active='p2';S.phase='main2';enterStep('end');pushPending();while(S.stack.length)resolveTop();render();0`);
  h.log('étape de fin : mains',h.js(`Z('p1','hand').length+' '+Z('p2','hand').length`));
  for(const [att,def] of [['p1','p2'],['p2','p1']]){
    t=await truce();const c=await h.add('Grizzly Bears','battlefield',att);
    h.js(`S.active='${att}';S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});atkSel={'${c}':'${def}'};declareAttackers(true);pushPending();while(S.stack.length)resolveTop();render();0`);
    h.log('attaque de',att,'| trêve en jeu',h.js(`S.perms.some(p=>p.uid==='${t}')`));
  }
};
