// Arrivées simultanées : un arrivant ne modifie pas l'arrivée des autres (614.12).
module.exports=async(W,h)=>{
  const src={name:'Source',types:['Creature'],p:1,t:1,abilities:[{kind:'static',text:'t',rule:{type:'etbExtraCounters',filter:{types:['Creature'],other:1},ctype:'+1/+1',n:1}}]};
  const bear={name:'Ours',types:['Creature'],p:2,t:2,abilities:[]};
  const count=()=>h.js(`S.perms.map(p=>p.card.name+':'+(p.counters['+1/+1']||0)).join()`);
  h.js(`S.perms=[];ENTB=99;addPerm(${JSON.stringify(src)},'p1');addPerm(${JSON.stringify(bear)},'p1');ENTB=0;render();0`);
  h.log('ensemble',count());
  h.js(`addPerm(${JSON.stringify(bear)},'p1');render();0`);h.log('ensuite',count());
  h.js(`S.perms=[];addPerm(${JSON.stringify(src)},'p1');render();runActions([{do:'mkToken',n:1,card:${JSON.stringify(bear)}}],{controller:'p1',name:'t',params:{}},compute(S).X,[],{},'t');0`);
  h.log('source déjà là',count());
  h.js(`S.perms=[];runActions([{do:'mkToken',n:2,card:${JSON.stringify(src)}}],{controller:'p1',name:'t',params:{}},compute(S).X,[],{},'t');0`);
  h.log('deux jetons source',count());
};
