// Sigarda : les sacrifices différés d'un effet adverse (capacité à retardement) sont aussi bloqués (101.2, 603.7d) ; ceux de son contrôleur non.
module.exports=async(W,h)=>{
  const st=()=>h.js(`S.perms.map(q=>q.controller+':'+q.card.name).sort().join(', ')`);
  const dl=(ctl,uid,acts)=>h.js(`S.delayed.push({id:'d'+(S.nextId++),step:'end',whose:'each',controller:'${ctl}',text:'sacrifice',actions:${JSON.stringify(acts)},parts:[],remembered:['${uid}'],src:{controller:'${ctl}',colors:[],types:[],name:'Effet',kws:[]},name:'Effet',turn:S.turn,once:1});S.active='p2';fireDelayed('end');pushPending();for(let i=0;i<4&&S.stack.length;i++)resolveTop();0`);
  const setup=async()=>{h.js(`S.perms=[];S.stack=[];S.delayed=[];S.pending=[];S.active='p2';S.phase='main2';0`);
    await h.add('Sigarda, Host of Herons','battlefield','p1');return h.add('Grizzly Bears','battlefield','p1');};
  let b=await setup();
  h.log('A fin de tour, effet adverse (fate sac)');await dl('p2',b,[{do:'fateRemembered',fate:'sac'}]);h.log(' ',await st());
  b=await setup();
  h.log('B meme chose, sacrificeRem');await dl('p2',b,[{do:'sacrificeRem'}]);h.log(' ',await st());
  b=await setup();
  h.log('C effet de p1 lui-meme (fate sac)');await dl('p1',b,[{do:'fateRemembered',fate:'sac'}]);h.log(' ',await st());
  h.js(`S.perms=[];S.stack=[];S.delayed=[];S.pending=[];0`);
  const b2=await h.add('Grizzly Bears','battlefield','p1');
  h.log('D sans Sigarda, effet adverse');await dl('p2',b2,[{do:'fateRemembered',fate:'sac'}]);h.log(' ',await st());
};
