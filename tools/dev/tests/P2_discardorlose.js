// The Death of Gwen Stacy, chapitre 2 : chaque joueur peut défausser une carte, sinon perd 3 PV.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;p.life=20;}0`);
  const s=await h.add('The Death of Gwen Stacy','battlefield','p1');await h.add('Forest','hand','p1');await h.add('Island','hand','p2');
  h.js(`S.stack=[];S.pending=[];const p=S.perms.find(x=>x.uid==='${s}');const a=p.card.abilities.find(a=>a.on.n===2);S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.text,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf({actions:a.do},''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<6){h.log('question :',h.js(`pick.qs[pick.i].q.slice(0,90)`));h.js(`const q=pick.qs[pick.i];answer(q.opts.some(o=>o[1]==='Forest')?[q.opts[0][0]]:[]);0`);}
  h.log(h.js(`S.players.map(p=>p.id+' PV '+p.life+' main '+Z(p.id,'hand').length+' cim. '+Z(p.id,'graveyard').length).join(' | ')`));
};
