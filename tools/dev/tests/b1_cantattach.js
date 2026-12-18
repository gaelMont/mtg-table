// Consecrate Land : la terre est indestructible et aucune autre Aura ne peut l'enchanter (303.4c, 303.4j, ruling 2006-09-25)
module.exports=async(W,h)=>{
  const land=await h.add('Plains','battlefield','p1');
  const aura=(n,t)=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'p1');p.attachedTo=${JSON.stringify(t)};return p.uid`);
  const wg=await aura('Wild Growth',land);
  const cl=await aura('Consecrate Land',null);
  const att=(u,t)=>h.js(`S.perms.find(p=>p.uid==='${u}').attachedTo=${t?`'${t}'`:'null'};0`);
  const auras=()=>h.js(`S.perms.filter(p=>p.uid==='${wg}'||p.uid==='${cl}').map(p=>p.card.name+' > '+(p.attachedTo===${JSON.stringify(land)}?'Plains':p.attachedTo)).sort().join(' ; ')`);
  h.log('Wild Growth seule',await auras());
  await att(cl,land);
  h.log('Consecrate Land arrive',await h.js(`(()=>{return sbas(compute(S).X).filter(x=>x.rule==='704.5m').map(x=>x.txt).join(' | ')})()`));
  h.log('indestructible',await h.js(`hasKw(compute(S).X.objs['${land}'],'Indestructible')`));
  const src={name:'Wild Growth',controller:'p1',types:['Enchantment'],sub:['Aura'],isSpell:true};
  const lt=(u,s)=>h.js(`(()=>{const X=compute(S).X;const l=legalTarget(X.objs['${u}'],{types:['Land']},${JSON.stringify(s)},X);return l.ok+' '+l.why.join('|')})()`);
  h.log('sort d\'Aura : la terre est refusée',await lt(land,src));
  const l2=await h.add('Forest','battlefield','p1');
  h.log('autre terre permise',await lt(l2,src));
  h.log('un non-Aura peut la cibler',await lt(land,{name:'Bolt',controller:'p1',types:['Instant'],sub:[],isSpell:true}));
};
