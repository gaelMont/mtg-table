// Ajani Steadfast : -2 (marqueurs +1/+1 sur tes créatures, loyauté sur tes AUTRES planeswalkers), -7 emblème (prévenez toutes les blessures sauf 1 à toi et à tes planeswalkers).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;0`);
  const aj=await h.add('Ajani Steadfast','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const ob=await h.add('Grizzly Bears','battlefield','p2');
  const pw=await h.add('Jace Beleren','battlefield','p1');
  const abil=i=>h.js(`const p=S.perms.find(x=>x.uid==='${aj}');p.counters.loyalty=7;const e=p.card.activations[${i}];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Ajani',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  const ctr=(u,k)=>h.js(`S.perms.find(x=>x.uid==='${u}').counters['${k}']||0`);
  const j0=await ctr(pw,'loyalty');
  await abil(1);
  h.log(' -2 : ours p1 marqueur',await ctr(bear,'+1/+1'),'| ours p2',await ctr(ob,'+1/+1'),'| Jace loyauté +',(await ctr(pw,'loyalty'))-j0);
  const dmg=(t,n)=>h.js(`(()=>{const p=P_('p1');const l0=p.life;const w=S.perms.find(x=>x.uid==='${pw}');const c0=w.counters.loyalty;const src={name:'Source',uid:null,controller:'p2',colors:['R'],types:['Instant'],sub:[],super:[],kws:[]};dealDmg(src,'${t}',${n},false,compute(S).X);return '${t}'==='P:p1'?l0-P_('p1').life:c0-S.perms.find(x=>x.uid==='${pw}').counters.loyalty})()`);
  h.log(' sans emblème : 5 blessures au joueur',await dmg('P:p1',5));
  await abil(2);
  h.log(' emblèmes :',await h.js(`S.emblems.length`));
  h.log(' avec emblème : 5 au joueur',await dmg('P:p1',5),'| 5 au planeswalker',await dmg(pw,5),'| 1 au joueur',await dmg('P:p1',1));
  const o=await h.js(`(()=>{const p=P_('p2');const l0=p.life;dealDmg({name:'Source',uid:null,controller:'p1',colors:['R'],types:['Instant'],sub:[],super:[],kws:[]},'P:p2',5,false,compute(S).X);return l0-P_('p2').life})()`);
  h.log(' 5 à l\'adversaire (non protégé)',o);
};
