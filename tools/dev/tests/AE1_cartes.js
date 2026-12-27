// AE1 : Lavabrink Venturer (protection par parité), Land's Edge (terrain défaussé), Lair of the Hydra (X, arrivée), Laboratory Drudge (cimetière).
module.exports=async(W,h)=>{
  const ans=v=>{while(h.js(`!!pick&&pick.mode==='choice'`))h.js(`answer(${JSON.stringify(v)})`);};
  const res=()=>{let n=0;while(h.js(`S.stack.length`)&&n++<8)h.js(`resolveTop();0`);};
  const enter=(n,pl='p1')=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'${pl}',{enteredTurn:S.turn});enterWithChoices(p,compute(S).X);render();return p.uid;`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  reset();
  for(const par of ['odd','even']){reset();
    const v=await enter('Lavabrink Venturer');ans(par);h.js(`render();0`);
    const bears=await h.add('Grizzly Bears','battlefield','p2');/* VM 2 */const elf=await h.add('Llanowar Elves','battlefield','p2');/* VM 1 */
    h.js(`render();0`);
    const pr=u=>h.js(`protQualities(R.X.objs['${v}']).some(q=>protects(q,R.X.objs['${u}']))`);
    h.log(par,': choix',h.js(`S.perms.find(p=>p.uid==='${v}').params.chosenParity`),'protégé VM2',pr(bears),'VM1',pr(elf));
  }
  reset();
  const le=await h.add("Land's Edge",'battlefield','p1');
  for(const [who,nom] of [['p2','Forest'],['p2','Grizzly Bears'],['p1','Forest']]){
    const c=await h.add(nom,'hand',who);
    const life=h.js(`P_('p1').life`);
    h.js(`openCheck(null,null,'ability','${le}',0);pick.player='${who}';render();pick.sel={'0':['P:p1']};pick.xs={0:['${c}']};render();doStack();0`);
    const st=h.js(`S.stack.length`);res();
    h.log(who,'défausse',nom,': pile',st,'PV p1',life,'->',h.js(`P_('p1').life`),'en main',h.js(`Z('${who}','hand').some(e=>e.id==='${c}')`));
  }
  reset();
  for(const n of [1,2]){reset();for(let i=0;i<n;i++)await h.add('Forest','battlefield','p1');
    const l=await enter('Lair of the Hydra');h.js(`render();0`);
    h.log('autres terrains',n,'engagé',h.js(`!!S.perms.find(p=>p.uid==='${l}').tapped`));}
  // {X}{G} : X=3 devient 3/3 verte Hydre, X=0 illégal
  reset();const L=await h.add('Lair of the Hydra','battlefield','p1');for(let i=0;i<5;i++)await h.add('Forest','battlefield','p1');h.js(`render();0`);
  h.js(`openCheck(null,null,'ability','${L}',0);pick.x=0;render();0`);h.log('X=0 valide',h.js(`!!pick.valid`));h.js(`pick.x=3;render();0`);h.log('X=3 valide',h.js(`!!pick.valid`));
  h.js(`pick.x=3;render();doStack();0`);res();h.js(`render();0`);
  h.log('X=3 :',h.js(`(()=>{const o=R.X.objs['${L}'];return o.p+'/'+o.t+' '+o.types.join(' ')+' '+o.sub.join(' ')+' '+o.colors.join('')})()`));
  // Venturer (impair) : un sort {X}{R} compte X sur la pile
  reset();const V=await enter('Lavabrink Venturer');ans('odd');h.js(`S.active='p2';0`);for(let i=0;i<5;i++)await h.add('Mountain','battlefield','p2');
  for(const x of [1,2]){const f=await h.add('Fireball','hand','p2');h.js(`openCheck(locate('${f}').e.card,'p2','cast',null,0,'${f}');pick.x=${x};pick.sel={'0':['${V}']};render();0`);
    h.log('Fireball X='+x,'(VM',x+1,') ciblage légal',h.js(`!!pick.valid`));h.js(`pick=null;0`);}
  // Laboratory Drudge
  for(const mode of ['rien','sort','capacité']){reset();h.js(`S.ts={spells:{}};0`);await h.add('Laboratory Drudge','battlefield','p1');await h.add('Forest','library','p1');
    if(mode==='sort'){const t=await h.add('Think Twice','graveyard','p1');h.js(`openCheck(locate('${t}').e.card,'p1','cast',null,0,'${t}');render();doStack();0`);res();}
    if(mode==='capacité'){const t=await h.add('Deathrite Shaman','battlefield','p1');await h.add('Sanitarium Skeleton','graveyard','p1');
      h.js(`render();0`);const e=h.js(`Z('p1','graveyard').find(e=>e.card.name==='Sanitarium Skeleton').id`);h.js(`openCheck(locate('${e}').e.card,'p1','zact',null,0,'${e}');render();doStack();0`);res();}
    const n=h.js(`Z('p1','hand').length`);h.js(`emit({type:'step',step:'end',player:S.active},compute(S).X);pushPending();0`);res();
    h.log(mode,': pioche',h.js(`Z('p1','hand').length`)-n);}
};
const base=module.exports;
module.exports=async(W,h)=>{await base(W,h);
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  await h.add("Land's Edge",'battlefield','p1');const n=await h.add("Land's Edge",'battlefield','p2');
  h.js(`render();0`);h.log('monde (704.5k) :',h.js(`S.perms.map(p=>p.uid==='${n}'?'récent':'ancien').join()+' | cim p1 '+Z('p1','graveyard').filter(e=>e.card.name==="Land's Edge").length`));
};
