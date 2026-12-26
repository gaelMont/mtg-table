module.exports=async(W,h)=>{
 const b=await h.add('The Book of Vile Darkness');await h.add('Eye of Vecna');await h.add('Hand of Vecna');
 for(let i=0;i<5;i++)await h.add('Swamp','library','p1');
 const end=()=>h.js(`S.pending=[];emit({type:'step',step:'end',player:'p1'},compute(S).X);S.pending.length`);
 h.js(`S.active='p1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};lifeAdd('p1',-1);S.pending=[]`);
 h.log('fin de tour, 1 PV perdu',end());
 h.js(`lifeAdd('p1',-1)`);h.log('fin de tour, 2 PV perdus',end());
};
const prev=module.exports;
module.exports=async(W,h)=>{
 await prev(W,h);
 h.js(`S.pending=[];S.stack=[];S.perms=[];for(const p of S.players)p.life=40;pick=null;0`);
 await h.add('The Book of Vile Darkness');await h.add('Eye of Vecna');await h.add('Hand of Vecna');
 h.js(`(()=>{const P=n=>S.perms.find(x=>x.card.name===n);const b=P('The Book of Vile Darkness');const act=b.card.activations[0];const X=compute(S).X;
  const pk={mode:'ability',card:b.card,player:'p1',srcUid:b.uid,act,xs:{1:[P('Eye of Vecna').uid],2:[P('Hand of Vecna').uid]}};
  const r=payXCosts(pk,X);S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:b.card.name,text:act.label,card:b.card,controller:'p1',src:b.card,srcUid:b.uid,perm:null,units:[{...unitOf(act,''),targets:[],targets2:[]}],params:{_cost:r.cv},forced:false,thisAb:null});resolveTop();pushPending();
  let g=0;while(S.stack.length&&g++<4){resolveTop();pushPending();}render();})()`);
 h.log('champ :',h.js(`S.perms.map(p=>p.card.name).join(',')`),'; vie',h.js(`P_('p1').life`));
 h.log('déclenchées de Vecna :',h.js(`S.perms.find(p=>p.card.name==='Vecna').card.abilities.filter(a=>a.kind==='triggered').length`));
};
