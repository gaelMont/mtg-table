// AK1 : From Under the Floorboards (folie X), Froghemoth (cartes de créature exilées), Friendly Neighborhood (capacité accordée)
module.exports=async(W,h)=>{
  h.js(`S.stack=[];S.pending=[];0`);
  const life=p=>h.js(`P_('${p}').life`);
  const cast=async(way,x)=>{
    await h.add('From Under the Floorboards','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='From Under the Floorboards');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,way:${JSON.stringify(way)},units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{X:${x}},forced:false,thisAb:null});resolveTop();0`);
  };
  const zs=()=>h.js(`(()=>{const z=S.perms.filter(p=>/Zombie/.test(p.card.name));return z.length+' dont engagés '+z.filter(p=>p.tapped).length})()`);
  let l=life('p1');await cast(null,0);h.log('normal : zombies',zs(),'; PV +',life('p1')-l);
  h.js(`S.perms=[];0`);l=life('p1');await cast('madness',5);h.log('folie X=5 : zombies',zs(),'; PV +',life('p1')-l);

  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const f=await h.add('Froghemoth','battlefield','p1');
  for(const n of ['Grizzly Bears','Shock','Forest','Llanowar Elves','Island'])await h.add(n,'graveyard','p2');
  await h.add('Grizzly Bears','graveyard','p1');
  l=life('p1');
  h.js(`S.pending=[];S.phase='bcombat';S.combat={attackers:{'${f}':'p2'},blockers:{},blocked:{},assign:{}};S.phase='cdamage';render();dealDamage(true);0`);
  h.log('cibles max :',h.js(`S.pending[0]?pendMax(S.pending[0]):'aucun déclencheur'`));
  h.js(`const t=S.pending[0];const g=Z('p2','graveyard');const id=(pl,n)=>'Z:'+Z(pl,'graveyard').find(e=>e.card.name===n).id;t.sel=[id('p1','Grizzly Bears'),...['Grizzly Bears','Shock','Forest','Llanowar Elves','Island'].map(n=>id('p2',n))];pushPending();0`);
  h.log('cibles retenues :',h.js(`S.stack[0].units[0].targets.map(u=>locate(u.slice(2)).e.card.name+'/'+locate(u.slice(2)).pid).join(', ')`));
  l=life('p1');h.js(`resolveTop();0`);
  h.log('marqueurs +1/+1 :',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${f}').counters)`),'; PV +',life('p1')-l,'; exil p2',h.js(`Z('p2','exile').length`),'; cimetière p1',h.js(`Z('p1','graveyard').filter(e=>e.card.name==='Grizzly Bears').length`));

  h.js(`S.perms=[];S.stack=[];S.pending=[];S.combat=null;0`);
  const land=await h.add('Forest','battlefield','p1');
  const fn=await h.jsa(`const c=await dbCard('Friendly Neighborhood');const p=addPerm(clone(c),'p1');p.attachedTo='${land}';render();return p.uid;`);
  h.js(`emit({type:'etb',uid:'${fn}'},compute(S).X);pushPending();resolveTop();render();0`);
  h.log('citoyens :',h.js(`S.perms.filter(p=>/Citizen/.test(p.card.name)).length`));
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const acts=()=>h.js(`(compute(S).X.objs['${land}'].abilities||[]).filter(a=>a.kind==='activated').map(a=>(a.act&&a.act.sorcery?'rituel ':'')+a.text.slice(0,20)).join(' | ')`);
  h.log('capacités du terrain :',acts());
  h.log(h.js(`(()=>{S.phase='main1';S.active='p1';S.pending=[];S.stack=[];S.players.find(p=>p.id==='p1').pool={C:1};const i='g'+compute(S).X.objs['${land}'].abilities.find(a=>a.kind==='activated').iid;render();openCheck(null,null,'ability','${land}',i);if(!pick)return toast;pick.sel={'0':['${bear}']};render();doStack();return 'activation'})()`));
  h.log('sur la pile :',h.js(`S.stack.length`),'; terrain engagé',h.js(`!!S.perms.find(p=>p.uid==='${land}').tapped`));
  await h.add('Grizzly Bears','battlefield','p1');
  h.js(`resolveTop();0`);
  h.log('ours adverse (3 citoyens + 1 arrivé avant la résolution) :',h.js(`const o=compute(S).X.objs['${bear}'];o.p+'/'+o.t`));
};
