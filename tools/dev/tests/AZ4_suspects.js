// Suspects d'oracle : facultatifs, « sauf si », combat jusqu'à une cible, finalité 4/4, mana à flashback.
module.exports=async(W,h)=>{
  const card=async n=>JSON.parse(await h.jsa(`return JSON.stringify(await dbCard(${JSON.stringify(n)}))`));
  const f=async(n,fn)=>h.log(n,':',fn(await card(n)));
  await f('Volcanic Spite',c=>c.spell.actions[1].optional);
  await f('Wicked Guardian',c=>c.abilities[0].do[0].min);
  await f('Winternight Stories',c=>JSON.stringify(c.spell.actions[1].orType));
  await f('Aberrant Mind Sorcerer',c=>c.abilities[0].do[0].results[0].then[0].may);
  await f('"Lifetime" Pass Holder',c=>c.abilities[1].may);
  await f('Animus of Predation',c=>c.abilities.map(a=>a.kind).join());
  h.log('mana Altar',h.js(`textCat('Spend this mana only to cast spells with flashback from a graveyard.')`),
    h.js(`[catOk('flashbackgy',{zone:'graveyard',card:{abilities:[{kind:'keyword',name:'Flashback {2}'}]}}),catOk('flashbackgy',{zone:'hand',card:{kws:['Flashback']}})].join()`));
  // Amok Time I : combat réel
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Llanowar Elves','battlefield','p2');
  await h.jsa(`const c=await dbCard('Amok Time');const ab=c.abilities[0];S.stack=[{uid:'s8',kind:'trigger',name:c.name,text:ab.text,controller:'p1',src:{controller:'p1',types:c.types,colors:c.colors,name:c.name,card:c},units:[{...unitOf({actions:ab.do,target:ab.target,target2:ab.target2,minTargets2:0},''),targets:['${a}'],targets2:['${b}']}]}];resolveTop();return 0;`);
  h.log('Amok I : blessures de l\'elfe',h.js(`render();S.perms.find(p=>p.uid==='${b}')?.damage||(S.perms.some(p=>p.uid==='${b}')?0:'mort')`),'| ours blessé',h.js(`S.perms.find(p=>p.uid==='${a}')?.damage||0`));
  // Admiral Brass : le pirate revient 4/4 avec un marqueur finalité
  const g=await h.add('Dire Fleet Hoarder','graveyard','p1');
  await h.jsa(`const c=await dbCard('Admiral Brass, Unsinkable');const ab=c.abilities[1];S.stack=[{uid:'s9',kind:'trigger',name:c.name,text:ab.text,controller:'p1',src:{controller:'p1',types:c.types,colors:c.colors,name:c.name,card:c},units:[{...unitOf({actions:ab.do,target:ab.target},''),targets:['Z:${g}'],targets2:[]}]}];resolveTop();return 0;`);
  for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer('y');0`);
  h.log('Brass',h.js(`(()=>{const p=S.perms.find(p=>p.card.name==='Dire Fleet Hoarder');if(!p)return'absent';const o=compute(S).X.objs[p.uid];return o.p+'/'+o.t+' finalité '+(p.counters.finality||0)+' célérité '+JSON.stringify([o.kws,o.ks,(o.abilities||[]).filter(a=>a.kind==='keyword').map(a=>a.name)])})()`));
};
