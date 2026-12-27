// Répartition de mana incomplète envoyée par script : refusée (106.4).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';render();0`);
  h.js(`S.stack.push({uid:'s1',kind:'effect',name:'Essai',controller:'p1',srcUid:null,src:{name:'Essai',controller:'p1',colors:[],types:[],sub:[],super:[],kws:[]},units:[{targets:[],tfilter:null,parts:[],actions:[{do:'addMana',combo:'RG',n:3}]}],ev:{},params:{}});resolveTop();render();0`);
  const t=v=>h.js(`if(pick)answer(${JSON.stringify(v)});(pick?'refusée, question ouverte':'acceptée')`);
  h.log('1 sur 3 :',t(['R']));h.log('couleur hors choix :',t(['R','G','U']));h.log('complète :',t(['R','R','G']));
  h.log(h.js(`S.log.filter(l=>/mana/i.test(l)).slice(-1)[0]`).slice(0,120));
};
