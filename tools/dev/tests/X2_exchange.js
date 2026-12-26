// Puca's Mischief (cibles liées par la valeur de mana) et Psychic Transfer (échange de PV conditionnel)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];for(const p of S.players){p.life=20;for(const z in p.zones)p.zones[z]=[];}0`);
  const ctl=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o?o.controller:'parti'})()`);
  const step=()=>h.js(`compute(S);pushPending();0`);
  const res=()=>{h.js(`resolveTop();0`);for(let i=0;i<4&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));const A={};for(const q of qs)A[q.key]=[(q.opts||[])[0]?.[0]];h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}};
  for(const cas of ['normal','aucune cible','mv change']){
    reset();await h.add("Puca's Mischief",'battlefield','p1');
    const a=await h.add('Grizzly Bears','battlefield','p1');
    const big=await h.add('Serra Angel','battlefield','p2');
    const b=cas==='aucune cible'?null:await h.add('Grizzly Bears','battlefield','p2');
    h.js(`emit({type:'step',step:'upkeep',player:'p1'});0`);
    // cas sans cible légale pour la seconde : seul un permanent de valeur de mana 1 ou 0 côté p1
    h.js(`S.pending[0].sel=['${a}'];0`);step();
    h.log(cas,': pile',h.js(`S.stack.length`),h.js(`JSON.stringify(S.stack[0]?.units?.[0]?.targets2?.map(u=>compute(S).X.objs[u].name)||[])`));
    if(cas==='mv change')h.js(`S.perms.find(p=>p.uid==='${b}').card.mv=9;0`);
    res();
    h.log(' ours de p1 ->',ctl(a),'; ange de p2 ->',ctl(big),b?'; ours de p2 -> '+ctl(b):'');
  }
  for(const [l1,l2,lock] of [[20,15,0],[20,14,0],[2,-3,0],[18,20,1]]){
    reset();if(lock)await h.add('Platinum Emperion','battlefield','p2');
    h.js(`S.players[0].life=${l1};S.players[1].life=${l2};0`);
    await h.jsa(`const c=await dbCard('Psychic Transfer');const sp=c.spell;S.stack.push({uid:'s1',kind:'spell',name:c.name,card:clone(c),controller:'p1',src:srcOfCard(c,'p1'),units:[{...unitOf(sp,''),targets:['P:p2'],targets2:[]}],params:{}});resolveTop();return 0;`);
    h.log('PV',l1,l2,lock?'(Emperion)':'','->',h.js(`S.players[0].life+' '+S.players[1].life`));
  }
};
