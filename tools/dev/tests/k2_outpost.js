// Kjeldoran Outpost : si elle devait arriver, sacrifier une Plaine à la place ; sinon elle va au cimetière (614.1a, 701.21a)
module.exports=async(W,h)=>{
  const st=()=>h.js(`'champ '+S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).sort().join(',')+' ; cimetière '+Z('p1','graveyard').map(e=>e.card.name).sort().join(',')+' ; pile '+S.stack.length+' ; pick '+(!!pick)`);
  const enter=()=>{h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Kjeldoran Outpost');takeCard(e.id);cardToBattlefield(e,'p1');0`);};
  const ans=(u)=>h.js(`const q=pick.qs[0];const key=q.key;pick.done({[key]:${u?`[q.opts.find(o=>/${u}/.test(o[1]))[0]]`:'[]'}});pick=null;0`);
  await h.add('Kjeldoran Outpost','hand','p1');await h.add('Kjeldoran Outpost','hand','p1');await h.add('Kjeldoran Outpost','hand','p1');
  h.log('A aucune Plaine');enter();h.log(' ',await st());
  await h.add('Plains','battlefield','p1');await h.add('Forest','battlefield','p1');
  h.log('B on refuse de sacrifier');enter();h.log(' choix proposés :',h.js(`pick.qs[0].opts.map(o=>o[1]).join(',')`));ans(null);h.log(' ',await st());
  h.log('C on sacrifie la Plaine');enter();ans('Plains');h.log(' ',await st());
};
