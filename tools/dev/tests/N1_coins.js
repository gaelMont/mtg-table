// Two-Headed Giant : deux pièces jetées à l'attaque ; double initiative si deux faces, menace si deux piles, rien si mélange (705.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=S.perms.filter(p=>p.controller!=='p1');S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const id=await h.add('Two-Headed Giant','battlefield','p1');
  for(const [lab,seq] of [['face face','[true,true]'],['pile pile','[false,false]'],['face pile','[true,false]']]){
    h.js(`(()=>{const q=${seq};let i=0;coin=()=>q[i++];S.floating=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};const g=S.perms.find(p=>p.card.name==='Two-Headed Giant');emit({type:'attacks',uid:g.uid,player:'p1'});for(let n=0;n<4&&(S.pending.length||S.stack.length);n++){if(S.pending.length)pushPending();else resolveTop();}})();0`);
    h.log(lab,await h.js(`(()=>{const X=compute(S).X;const g=S.perms.find(p=>p.card.name==='Two-Headed Giant');const n=X.objs[g.uid].abilities.filter(a=>a.kind==='keyword').map(a=>a.name);return n.join(', ')||'aucun mot-clé'})()`));
    h.js(`S.effects=(S.effects||[]).filter(e=>0);S.continuous&&(S.continuous=[]);S.temp&&(S.temp=[]);S.eot&&(S.eot=[]);0`);
  }
};
