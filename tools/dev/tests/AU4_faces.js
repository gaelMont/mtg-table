// Lancements gratuits filtrés par valeur de mana : faces et moitiés (601.3e, 709.4b, 715.3a, 702.85a, 702.102a).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;toast='';S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['library','graveyard','exile','hand'])Z(p.id,z).length=0});0`);
  const run=acts=>h.js(`S.stack.push({uid:'sa',kind:'spell',name:'Test',text:'',card:{name:'Test',types:['Sorcery']},controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:['Sorcery']},units:[{parts:[],actions:${acts},targets:[]}],params:{},forced:true});resolveTop();0`);
  const faces=()=>h.js(`S.loop&&S.loop.faceOk?S.loop.castable.map(id=>locate(id).e.card.name+' '+JSON.stringify(S.loop.faceOk[id])).join(' ; '):'aucun'`);
  for(const mv of [5,6]){
    reset();await h.add('Give','hand','p1');
    run(`[{do:'loop',kind:'freeHand',zone:'hand',n:1,free:1,mvMax:${mv}}]`);
    h.log('main, VM '+mv+' ou moins :',faces());
  }
  reset();const g2=await h.add('Give','exile','p1');
  h.js(`S.stack.push({uid:'sa',kind:'spell',name:'Test',text:'',card:{name:'Test',types:['Sorcery']},controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:['Sorcery']},units:[{parts:[],actions:[{do:'castRem',filter:{mvMax:3}}],targets:[]}],params:{},remCards:['${g2}'],forced:true});resolveTop();0`);
  h.log('castRem VM 3 ou moins (pas de fusion depuis l\'exil) :',faces());
  // cascade : carte scindée (VM 2+2), puis aventure dont la face aventure dépasse la limite
  const casc=async(n,lim)=>{reset();const id=await h.add(n,'library','p1');run(`[{do:'cascade',mv:${lim}}]`);return h.js(`Z('p1','exile').map(e=>e.card.name).join()||'rien'`);};
  h.log('cascade <4, Fire // Ice :',await casc('Fire',4));
  h.log('cascade <5, Fire // Ice :',await casc('Fire',5));
  h.log('cascade <2, Giant Killer :',await casc('Giant Killer',2));
  const essai=face=>h.js(`(()=>{const e=Z('p1','exile')[0];pick=null;toast='';openCheck(e.card,'p1','cast',null,null,e.id${face?',1':''});if(!pick)return 'refusé';const w=curWay(pick);pick=null;return w?w.k:'sans permission'})()`);
  h.log('créature :',essai(0),'| Chop Down (VM 3) :',essai(1));
};
