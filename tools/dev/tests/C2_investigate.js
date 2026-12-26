// Erdwal Illuminator : une investigation de plus, seulement pour la première du tour ; un Indice créé sans « investigate » ne compte pas
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts={drawn:{},spells:{}};0`);
  await h.add('Erdwal Illuminator','battlefield','p1');
  const clues=()=>h.js(`S.perms.filter(p=>p.card.name==='Clue').length`);
  const inv=(n,text,flag=true)=>h.js(`S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'x',text:'${text}',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'x',kws:[]},srcUid:null,units:[{actions:[{do:'token',name:'tk:c_a_clue_draw',n:${n},investigate:${flag}}],parts:[],targets:[],targets2:[],label:''}],params:{}});resolveTop();for(let i=0;i<5&&(S.pending.length||S.stack.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  inv(1,'Investigate (le mot seul ne suffit pas).',false);h.log('Indice sans investiguer :',clues());
  inv(2,'Investigate twice.');h.log('première investigation (x2) :',clues());
  inv(1,'Investigate.');h.log('deuxième du tour :',clues());
  h.js(`S.ts={drawn:{},spells:{}};0`);
  await h.add('Thraben Inspector','battlefield','p1');
  h.js(`emit({type:'etb',uid:S.perms[S.perms.length-1].uid});for(let i=0;i<6&&(S.pending.length||S.stack.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  h.log('nouveau tour, Thraben Inspector :',clues());
};
