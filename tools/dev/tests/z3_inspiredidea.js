// Inspired Idea : pioche 3 ; sans fendre, taille maximale de main -3 pour le reste de la partie ; fendu, aucun effet de main (702.148a, 402.2).
module.exports=async(W,h)=>{
  const run=async(way)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';0`);
    await h.add('Inspired Idea','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Inspired Idea");takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,way:${JSON.stringify(way)},units:[{...unitOf(${way?'e.card.ways[0].spellAlt':'e.card.spell'},''),targets:[],targets2:[]}],params:{X:0},forced:false,thisAb:null});resolveTop();render();0`);
    return h.js(`'main '+Z('p1','hand').length+' ; taille max '+(7+(playerRule('handDelta','p1')||0))+' ; emblèmes '+S.emblems.length`);
  };
  const h0=h.js(`Z('p1','hand').length`);
  h.log('normal :',await run(null));
  h.log('fendu  :',await run('cleave'));
};
