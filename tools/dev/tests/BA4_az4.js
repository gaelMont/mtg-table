// Cartes AZ4 jouées en partie : Volcanic Spite, Wicked Guardian, Winternight Stories, Aberrant Mind Sorcerer, « Lifetime » Pass Holder.
module.exports=async(W,h)=>{
  const reset=async()=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.ts={};S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{P_(p).life=40;for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);for(let i=0;i<6;i++)await h.add('Island','library','p1');};
  let ANS=[];
  const drive=()=>{for(let n=0;n<20;n++){if(h.js(`!!pick`)){const a=ANS.shift();if(a===undefined){h.log('question sans réponse',h.js(`JSON.stringify([pick.mode,pick.title,pick.qs&&pick.qs[pick.i]]).slice(0,300)`));return;}h.js(a);}else if(h.js(`S.pending.length>0`))h.js(`pushPending();render();0`);else if(h.js(`S.stack.length>0`))h.js(`resolveTop();render();0`);else return;}};
  const cast=(n,t)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:c.colors,types:c.types,sub:[],name:c.name,isSpell:true,kws:[]},units:[{...unitOf(c.spell,''),targets:${t?`['${t}']`:'[]'},targets2:[]}],params:{},forced:false});return 0`);
  const zones=()=>h.js(`['hand','graveyard','library'].map(z=>z+'='+Z('p1',z).map(e=>e.card.name).filter(n=>n!=='Island').join('+')+'('+Z('p1',z).length+')').join(' ')`);
  const enter=(n)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const e=putCard('p1','hand',c);const l=takeCard(e.id);const p=cardToBattlefield(l.e,'p1');render();return p.uid`);
  const ans=(v)=>`answer(${v})`;
  const hid=(n)=>`Z('p1','hand').find(e=>e.card.name==='${n}').id`;

  // Volcanic Spite : avec et sans carte mise au-dessous
  for(const oui of [true,false]){await reset();await h.add('Shock','hand','p1');const b=await h.add('Hill Giant','battlefield','p2');await cast('Volcanic Spite',b);ANS=[ans(oui?`[${hid('Shock')}]`:`[]`)];drive();h.log('Spite',oui,zones(),'géant',h.js(`S.perms.some(p=>p.uid==='${b}'&&p.damage<3)?'vivant':'mort ou 3 blessures'`),'dessous',h.js(`Z('p1','library').at(-1)?.card.name`));}

  // Wicked Guardian : blesser une autre créature, ou refuser
  for(const oui of [true,false]){await reset();const b=await h.add('Hill Giant','battlefield','p1');ANS=[ans(oui?`['${b}']`:`[]`)];await enter('Wicked Guardian');drive();h.log('Guardian',oui,zones(),'blessures géant',h.js(`S.perms.find(p=>p.uid==='${b}')?.damage||0`));}

  // Winternight Stories : une créature suffit, sinon deux cartes
  for(const cre of [true,false]){await reset();await h.add(cre?'Grizzly Bears':'Shock','hand','p1');await h.add('Opt','hand','p1');await cast('Winternight Stories');ANS=cre?[ans(`'yes'`),ans(`[${hid('Grizzly Bears')}]`)]:[ans(`[${hid('Shock')},${hid('Opt')}]`)];drive();h.log('Winternight',cre?'créature':'deux cartes',zones());}

  // Aberrant Mind Sorcerer : d20 forcé, les deux paliers
  for(const [d,oui] of [[5,true],[5,false],[15,true]]){await reset();await h.add('Shock','graveyard','p1');h.js(`window.__r=Math.random;Math.random=()=>${(d-1)/20+0.001};0`);ANS=[];const u=await enter('Aberrant Mind Sorcerer');
    ANS=[`answer(${oui?"'yes'":"'no'"})`];drive();h.log('question posée :',ANS.length===0);h.js(`Math.random=window.__r;0`);h.log('Sorcerer d20',d,oui,'restant',ANS.length,zones(),'dessus',h.js(`Z('p1','library')[0]?.card.name`));}

  // « Lifetime » Pass Holder : arrive engagé, ouvre une Attraction à la mort, revient sur un 6
  await reset();const u=await enter('"Lifetime" Pass Holder');h.log('engagé',h.js(`S.perms.find(p=>p.uid==='${u}').tapped`));
  h.js(`(S.players[0].zones.attractions??=[]).length=0;putCard('p1','attractions',{name:'Ferris Wheel',types:['Artifact'],sub:['Attraction'],lights:[2,6],abilities:[]});removePerm('${u}','gy',compute(S).X);0`);ANS=[];drive();
  h.log('mort : champ',h.js(`S.perms.map(p=>p.card.name).join(',')`),'| cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`));
  for(const d of [5,6]){ANS=[ans(`'yes'`),ans(`'yes'`)];h.js(`emit({type:'rolledDie',player:'p1',result:${d},natural:${d},toVisit:1},compute(S).X);0`);drive();h.log('jet',d,'champ',h.js(`S.perms.map(p=>p.card.name+(p.tapped?' (engagé)':'')).join(',')`));}
};
