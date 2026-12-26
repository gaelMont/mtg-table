// Audit des verbes étendu : défausse de saga, niveau accordé (Brimstone Mage), Gatta and Luzzu, Bloodthorn Flail
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.hand=p.hand||[]});0`);
  reset();
  await h.add('Brimstone Mage','battlefield','p1');
  h.js(`S.perms[0].counters={level:3};render();0`);
  h.log('Brimstone niveau 3 :',h.js(`actsOf(S.perms[0]).map(x=>x.a.label).filter(l=>l.includes('damage')).join(' / ')`));
  reset();
  await h.add('Bloodthorn Flail','battlefield','p1');
  h.log('Flail équiper :',h.js(`actsOf(S.perms[0]).map(x=>x.a.label).join(' / ')`));
  reset();
  await h.add('Gatta and Luzzu','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');
  const run=(acts,t)=>h.js(`S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'x',text:'x',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'x',kws:[]},srcUid:null,units:[{actions:${JSON.stringify(acts)},parts:[],targets:${t?"['"+t+"']":'[]'},targets2:[],label:''}],params:{}});resolveTop();for(let i=0;i<5&&(S.pending.length||S.stack.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  const bear=h.js(`S.perms.find(p=>p.card.name==='Grizzly Bears').uid`);
  run(JSON.parse(h.js(`JSON.stringify(S.perms.find(p=>p.card.name==='Gatta and Luzzu').card.abilities[1].do)`)),bear);
  run([{do:'damage',n:3,to:'target'}],bear);
  h.log('Gatta, 3 blessures :',h.js(`JSON.stringify([S.perms.find(p=>p.uid==='${bear}')?.counters,S.perms.find(p=>p.uid==='${bear}')?.damage||0])`));
  reset();
  await h.add('Founding of Omashu','battlefield','p1');
  h.log('Founding II :',h.js(`S.perms[0].card.abilities.filter(a=>a.on&&a.on.n===2).map(a=>a.do[0].do+' '+a.do[0].cost).join()`));
  // Intrude on the Mind : autant de marqueurs sur le Thopter que de cartes du tas mises au cimetière
  reset();
  h.js(`const c=dbCard('Grizzly Bears');S._pileIds=[0,1].map(i=>{const id='gy'+i;Z('p1','graveyard').push({id,card:c});return id;});0`);
  run(require('../../cards/Intrude on the Mind.json').spell.actions.slice(2),'');
  h.log('Thopter :',h.js(`JSON.stringify(S.perms.map(p=>[p.card.name,p.counters]))`));
};
