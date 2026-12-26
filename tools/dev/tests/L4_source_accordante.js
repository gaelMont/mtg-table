// Capacités accordées qui désignent la source accordante (détacher / sacrifier / marqueurs) et niveaux
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}S.active='p1';S.priority='p1';S.phase='main1';pick=null;render();0`);
  const att=(n,host)=>h.jsa(`const p=addPerm(await dbCard(${JSON.stringify(n)}),'p1',{attachedTo:'${host}'});render();return p.uid`);
  const uid=n=>h.js(`S.perms.find(p=>p.card.name===${JSON.stringify(n)})?.uid||''`);
  const acts=u=>h.js(`render();actsOf(S.perms.find(p=>p.uid==='${u}')).length`);
  const use=(u,mana,tg,k=0)=>h.js(`(()=>{render();const x=actsOf(S.perms.find(p=>p.uid==='${u}'))[${k}];Object.assign(poolOf('p1'),${JSON.stringify(mana||{})});openCheck(null,null,'ability','${u}',x.i);pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();const r=pick?'non activée':'activée';pick=null;return r})()`);
  const st=()=>h.js(`render();JSON.stringify({p2:P_('p2').life,perms:S.perms.map(p=>p.card.name+(p.tapped?'(T)':'')+(p.attachedTo?'(att)':'')+(p.damage?' blessé '+p.damage:'')+(R.X.objs[p.uid].controller==='p2'?' [p2]':'')+Object.entries(p.counters).filter(e=>e[1]).map(e=>' '+e[0]+'='+e[1]).join('')),cim:Z('p1','graveyard').map(e=>e.card.name),main:Z('p1','hand').map(e=>e.card.name)})`);
  const res=()=>h.js(`if(S.stack.length)resolveTop();render();0`);
  const run=async(tag,n,{creature='Grizzly Bears',mana,tg,k=0,foe}={})=>{reset();const b=await h.add(creature,'battlefield','p1');await att(n,b);let t=tg;if(foe)t=await h.add(foe,'battlefield','p2');h.log(tag,use(b,mana,t,k));res();h.log(' ',st());return b;};
  await run('shuriken','Shuriken',{foe:'Hill Giant'});
  await run('shuriken ninja','Shuriken',{creature:'Ninja of the Deep Hours',foe:'Hill Giant'});
  await run('torche','Blazing Torch',{tg:'P:p2'});
  h.log(' source',h.js(`(S.log||[]).map(l=>l.msg||l.t||l).filter(l=>/Blazing Torch.*(2 blessure|inflige)/.test(l)).length>0`));
  await run('kunai','Ninja\'s Kunai',{mana:{C:1},tg:'P:p2'});
  await run('boomerang','Razor Boomerang',{tg:'P:p2'});
  await run('trident','Surestrike Trident',{tg:'P:p2'});
  await run('bola','Leonin Bola',{foe:'Hill Giant'});
  await run('coeur','Heartseeker',{foe:'Hill Giant'});
  await run('poudre','Blinding Powder');
  await run('fleches incolore','Pathway Arrows',{mana:{C:2},foe:'Juggernaut'});
  await run('fleches colorée','Pathway Arrows',{mana:{C:2},foe:'Hill Giant'});
  {reset();const b=await h.add('Grizzly Bears','battlefield','p1');await att('Hankyu',b);const hk=uid('Hankyu');h.js(`S.perms.find(p=>p.uid==='${hk}').counters.aim=3;0`);h.log('hankyu',use(b,{}, 'P:p2',1));res();h.log(' ',st());h.js(`S.perms.find(p=>p.uid==='${b}').tapped=false;0`);h.log('hankyu visée',use(b,{},null,0));res();h.log(' ',st());}
  {reset();const b=await h.add('Grizzly Bears','battlefield','p1');await att('Archery Training',b);const au=uid('Archery Training');const t=await h.add('Hill Giant','battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${au}').counters.arrow=2;ensureCombat().attackers['${t}']='p1';S.active='p2';0`);h.log('archerie',use(b,{},t));res();h.log(' ',st());h.js(`S.combat=null;0`);}
  for(const [n,l] of [['Brimstone Mage',[0,1,3]],['Student of Warfare',[0,2]],['Joraga Treespeaker',[0,1]]]){for(const v of l){reset();const u=await h.add(n,'battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${u}').counters.level=${v};render();0`);h.log(n,'niveau',v,h.js(`JSON.stringify({act:actsOf(S.perms.find(p=>p.uid==='${u}')).length,pt:R.X.objs['${u}'].p+'/'+R.X.objs['${u}'].t,mana:R.X.objs['${u}'].abilities.filter(a=>a.kind==='mana').length})`));}}
};
