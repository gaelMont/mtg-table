// Mystical Teachings : cherche un éclair ou une carte avec flash (filtre any + withKw), puis mélange
module.exports=async(W,h)=>{
  for(const n of ['Grizzly Bears','Forest','Lightning Bolt','Brineborn Cutthroat','Llanowar Elves'])await h.add(n,'library','p1');
  await h.add('Mystical Teachings','hand','p1');
  const r=await h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Mystical Teachings');takeCard(e.id);const c=e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop({});let o=pick&&pick.mode==='choice'?pick.qs[pick.i].opts.map(x=>x[1]).sort().join(','):'aucun choix';if(pick&&pick.mode==='choice'){const A={...pick.A};const q=pick.qs[pick.i];const t=q.opts.find(x=>x[1]==='Brineborn Cutthroat');A[q.key]=[t[0]];pick=null;resolveTop(A);}o+=' | main : '+Z('p1','hand').map(x=>x.card.name).join(',');o+=' | bibliothèque : '+Z('p1','library').length;o`);
  h.log(r);
};
