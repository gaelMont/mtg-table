// Winds of Abandon : chaque contrôleur d'une créature exilée cherche autant de terrains de base (608.2h), seul ou en surcharge
module.exports=async(W,h)=>{
  h.js(`const q=JSON.parse(JSON.stringify(S.players[1]));q.id='p3';q.name='Troisième';q.zones={hand:[],library:[],graveyard:[],exile:[],command:[]};S.players.push(q);0`);
  for(const p of ['p1','p2','p3'])for(let i=0;i<4;i++)await h.add('Forest','library',p);
  const mine=await h.add('Grizzly Bears','battlefield','p1');
  const a1=await h.add('Grizzly Bears','battlefield','p2');
  const a2=await h.add('Llanowar Elves','battlefield','p2');
  const b1=await h.add('Grizzly Bears','battlefield','p3');
  const cast=async(tg,ov)=>{await h.add('Winds of Abandon','hand','p1');return h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Winds of Abandon');takeCard(e.id);const c=e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[],${ov?'overload:true,':''}}],params:{},forced:false,thisAb:null});resolveTop({});let g=0;while(pick&&pick.mode==='choice'&&g++<10){const A={...pick.A};const q=pick.qs[pick.i];A[q.key]=q.opts.slice(0,q.pickN).map(o=>o[0]);pick=null;resolveTop(A);}0`);};
  const st=()=>h.js(`['p1','p2','p3'].map(p=>p+' : '+S.perms.filter(x=>x.controller===p&&['Grizzly Bears','Llanowar Elves'].includes(x.card.name)).length+' créature(s), '+S.perms.filter(x=>x.controller===p&&x.card.name==='Forest').map(x=>x.tapped?'T':'d').join('')+', bibliothèque '+Z(p,'library').length).join(' | ')`);
  h.log('départ',await st());
  await cast([a1]);
  h.log('une cible',await st());
  await cast([],true);
  h.log('surcharge',await st());
};
