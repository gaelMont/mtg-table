// Suspects oracle (tu peux, couleurs différentes) et Soulbright, Through the Breach, Baba Lysaga.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.delayed=[];pick=null;toast='';S.manaChoice=null;S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players){p.zones={hand:[],library:[],graveyard:[],exile:[]};p.mana={}}render();0`);
  const flush=()=>h.js(`placePending&&0`);
  reset();const v=await h.add('Firemind Vessel','battlefield','p1');
  h.js(`S.perms[0].tapped=false;render();doManaAb('${v}',0,['R','R']);0`);h.log('Vessel R+R :',h.js(`(S.perms[0].tapped?'engagé':'dégagé')+' '+/différentes/.test(toast)`));
  h.js(`S.manaChoice=null;render();doManaAb('${v}',0,['R','U']);0`);h.log('Vessel R+U :',h.js(`S.perms[0].tapped?'engagé':'dégagé'`));
  // Stensia : treize permanents, refus puis acceptation
  for(const ans of ['no','yes']){reset();for(let i=0;i<11;i++)await h.add('Island','battlefield','p1');await h.add('Stensia Uprising','battlefield','p1');
    h.js(`S.phase='bcombat';enterStep('end');render();0`);
    const r=h.js(`(()=>{const t=S.pending[0];const a=S.perms.find(p=>p.card.name==='Stensia Uprising');const so={uid:'s1',kind:'effect',name:'Stensia Uprising',controller:'p1',srcUid:a.uid,src:{name:'Stensia Uprising',controller:'p1',colors:['R'],types:['Enchantment'],sub:[],super:[],kws:[]},params:{},ev:{},remembered:[]};const acts=a.card.abilities[0].do;const snap=JSON.stringify(S);let asked=false;try{runActions(acts,so,compute(S).X,[],{},'z');}catch(e){if(!e.__need)throw e;asked=e.__need.key;S=JSON.parse(snap);runActions(acts,so,compute(S).X,[],{[asked]:'${ans}'},'z');}return (asked?'demandé':'pas demandé')+' Stensia '+(S.perms.some(p=>p.card.name==='Stensia Uprising')?'reste':'sacrifiée');})()`);
    h.log('Stensia',ans,':',r);}
  // Sword of the Paruns : la créature équipée peut être engagée
  reset();const b=await h.add('Grizzly Bears','battlefield','p1');await h.add('Sword of the Paruns','battlefield','p1');
  h.log('Sword :',h.js(`(()=>{const s=S.perms.find(p=>p.card.name==='Sword of the Paruns');s.attachedTo='${b}';const a=s.card.activations.find(x=>x.actions[0].do==='tapOrUntap');const so={uid:'s2',kind:'ability',name:'Sword',text:a.label,controller:'p1',srcUid:s.uid,src:{name:'Sword',controller:'p1',colors:[],types:['Artifact'],sub:[],super:[],kws:[]},params:{},ev:{},remembered:[]};runActions(a.actions,so,compute(S).X,[],{},'z');return S.perms.find(p=>p.uid==='${b}').tapped?'ours engagé':'rien';})()`));
  // réponses : toujours la première option
  const answer=()=>{for(let k=0;k<4&&h.js(`!!pick`);k++)h.js(`(()=>{const P=pick;const A={...P.A};for(const q of P.qs){const o=(q.opts||q.a)[0][0];A[q.key]=q.opts?[o]:o;}pick=null;(P.done||resolveTop)(A);return 0})()`);};
  // Soulbright : à la troisième résolution, huit manas rouges (« tu peux »)
  reset();const f=await h.add('Soulbright Flamekin','battlefield','p1');const c=await h.add('Grizzly Bears','battlefield','p1');
  for(let i=1;i<=3;i++){await h.jsa(`const d=await dbCard('Soulbright Flamekin');const A=d.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:d.name,text:A.label,controller:'p1',srcUid:'${f}',src:srcOfCard(d,'p1'),units:[{...unitOf(A,""),targets:['${c}'],targets2:[]}],params:{}});resolveTop();return 0`);
    answer();
    h.log('Soulbright résolution',i,':',h.js(`(S.log||[]).slice(-1)[0].includes('(500.5)')?'huit manas ajoutés':'pas de mana'`));}
  // Through the Breach : créature avec célérité, sacrifiée à la prochaine étape de fin
  reset();await h.add('Grizzly Bears','hand','p1');
  await h.jsa(`const d=await dbCard('Through the Breach');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:d.name,card:clone(d),controller:'p1',owner:'p1',src:srcOfCard(d,'p1'),units:[{...unitOf(d.spell,""),targets:[],targets2:[]}],params:{}});resolveTop();return 0`);
  answer();
  h.log('Breach :',h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Grizzly Bears');return p?'arrivée, célérité '+JSON.stringify(compute(S).X.objs[p.uid]).includes('Haste'):'absente'})()`));
  h.js(`S.phase='bcombat';enterStep('end');render();0`);h.js(`pushPending();0`);for(let k=0;k<3&&h.js(`S.stack.length>0`);k++)h.js(`resolveTop();0`);
  h.log('après l\'étape de fin :',h.js(`S.perms.length+' permanent(s), cimetière '+Z('p1','graveyard').map(e=>e.card.name).join(', ')`));
  // Baba Lysaga : trois types de cartes sacrifiés
  reset();const bl=await h.add('Baba Lysaga, Night Witch','battlefield','p1');for(let i=0;i<4;i++)await h.add('Island','library','p1');
  for(const n of ['Grizzly Bears','Sol Ring','Island'])await h.add(n,'battlefield','p1');
  h.log('Baba sacXv :',h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${bl}');return JSON.stringify((p.card.activations[0].extra||[]).map(e=>[e.kind,e.n,e.upTo||0]))})()`));
  h.log('Baba résolution :',h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${bl}');const l=P_('p2').life,m=P_('p1').life;const so={uid:'bl1',kind:'ability',name:p.card.name,controller:'p1',srcUid:p.uid,src:srcOfCard(p.card,'p1'),params:{_cost:{sacObjs:[{types:['Creature']},{types:['Artifact']},{types:['Land']}]}},ev:{},remembered:[]};runActions(p.card.activations[0].actions,so,compute(S).X,[],{},'z');return 'adversaire '+(P_('p2').life-l)+', toi +'+(P_('p1').life-m)+', main '+Z('p1','hand').length})()`));
};
