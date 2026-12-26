// Cartes à niveaux (702.87, 711)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';P_('p1').life=20;0`);
  const add=n=>h.jsa(`const p=addPerm(await dbCard(${JSON.stringify(n)}),'p1');render();return p.uid`);
  const lvl=(u,n)=>h.js(`S.perms.find(p=>p.uid==='${u}').counters.level=${n};render();0`);
  const st=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+' '+o.abilities.filter(a=>a.kind==='keyword'&&!/^Level/.test(a.name)).map(a=>a.name).join(',')})()`);
  const b=await add('Beastbreaker of Bala Ged'),c=await add('Coralhelm Commander'),m=await add('Coral Merfolk');
  for(const n of [0,1,2,4]){lvl(b,n);lvl(c,n);h.log('niveau',n,'Beastbreaker',st(b),'| Coralhelm',st(c),'| Merfolk',st(m));}
  const p=await add('Hedron-Field Purists');
  for(const n of [0,1,5]){lvl(p,n);h.js(`P_('p1').life=20;dealDmg({name:'Source',controller:'p2',colors:[],types:[],kws:[]},'P:p1',4,false,compute(S).X);0`);h.log('niveau',n,'Purists',st(p),'PV',h.js(`P_('p1').life`));}
  const s=await add('Under-Construction Skyscraper');
  for(const n of [0,1,8]){lvl(s,n);h.log('gratte-ciel niveau',n,h.js(`compute(S).X.objs['${s}'].abilities.filter(a=>a.kind==='mana').map(a=>a.text).join(' / ')`));}
};
