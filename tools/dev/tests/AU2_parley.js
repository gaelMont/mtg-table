// Boneyard Parley : cibles dans plusieurs cimetières, adversaire choisi, deux piles, pile choisie sous ton contrôle, le reste chez les propriétaires.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';while(S.players.length<3){const q=clone(S.players[1]);q.id='p'+(S.players.length+1);q.name='Joueur '+(S.players.length+1);S.players.push(q);}S.players.forEach(p=>Z(p.id,'graveyard').length=0);0`);
  const a=await h.add('Grizzly Bears','graveyard','p1'),b=await h.add('Colossal Dreadmaw','graveyard','p2'),c=await h.add('Llanowar Elves','graveyard','p2');
  await h.add('Boneyard Parley','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Boneyard Parley');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify([a,b,c].map(x=>'Z:'+x))}}],params:{}});resolveTop();0`);
  const ans=v=>h.js(`const q=pick.qs[0],d=pick.done,A=pick.A;pick=null;A[q.key]=${JSON.stringify(v)};d(A);0`);
  const nq=h.js(`S.players.length`);
  if(nq>2){h.log('choix adversaire',h.js(`pick.qs[0].a.length`));ans('p2');}
  h.log('piles : cartes proposées',h.js(`pick.qs[0].opts.length`));ans([b]);
  h.log('options',h.js(`pick.qs[0].a.map(x=>x[1]).join(' / ')`));ans('1');
  h.log('champ',h.js(`S.perms.map(q=>q.card.name+':'+q.controller+':'+q.owner).join(',')`));
  h.log('cimetières',h.js(`S.players.slice(0,2).map(p=>Z(p.id,'graveyard').map(e=>e.card.name).join('+')).join(' | ')`));
};
