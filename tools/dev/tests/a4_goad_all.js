// Disrupt Decorum : provoque toutes les créatures que tu ne contrôles pas (701.15)
module.exports=async(W,h)=>{
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const c=await h.add('Hill Giant','battlefield','p2');
  const st=()=>h.js(`['${a}','${b}','${c}'].map(u=>Object.keys(S.perms.find(p=>p.uid===u).goadedBy||{}).join('+')||'-').join(' ')`);
  h.log('avant',st());
  await h.add('Disrupt Decorum','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Disrupt Decorum');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('après (p1 provoque les créatures de p2, pas la sienne)',st());
};
