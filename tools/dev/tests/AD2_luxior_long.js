// Luxior (marqueurs, planeswalker qui n'en est plus un, 613, 606.3) et Long Rest (valeurs de mana différentes, 601.2c)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.phase='main1';S.active='p1';for(const e of [...Z('p1','hand'),...Z('p1','graveyard')])takeCard(e.id);0`);
  const pw=await h.add('Jace Beleren','battlefield','p1'),lx=await h.add("Luxior, Giada's Gift",'battlefield','p1');
  const info=()=>h.js(`(()=>{const o=compute(S).X.objs['${pw}'];const p=S.perms.find(x=>x.uid==='${pw}');return o?o.types.join(' ')+' ['+o.sub.join(' ')+'] '+o.p+'/'+o.t+' loy '+(p.counters.loyalty||0):'parti'})()`);
  h.log('avant :',info());
  h.js(`S.perms.find(x=>x.uid==='${lx}').attachedTo='${pw}';render()`);h.log('équipé :',info());
  h.js(`S.perms.find(x=>x.uid==='${pw}').counters['+1/+1']=2;render()`);h.log('+2 marqueurs +1/+1 :',info());
  h.js(`S.perms.find(x=>x.uid==='${pw}').counters={};render()`);h.log('sans marqueur :',info());
  for(const n of ['Grizzly Bears','Runeclaw Bear','Lightning Bolt','Forest','Craw Wurm'])await h.add(n,'graveyard','p1');
  h.log('contrainte :',h.js(`(()=>{const C=Z('p1','graveyard');const id=n=>'Z:'+C.find(e=>e.card.name===n).id;const tc={diffMV:1};return [tcWhy(tc,[id('Grizzly Bears'),id('Runeclaw Bear')],[],[],compute(S).X)?'refus 2+2':'ok',tcWhy(tc,[id('Grizzly Bears'),id('Lightning Bolt'),id('Forest')],[],[],compute(S).X)||'ok'].join(' | ')})()`));
  const res=await h.jsa(`const c=await dbCard('Long Rest');const sp=c.spell;return JSON.stringify([sp.maxTargets,sp.minTargets,sp.target.tc])`);h.log(res);
};
