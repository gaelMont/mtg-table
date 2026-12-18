// Tiamat : à l'arrivée, si on l'a lancé, recherche de jusqu'à cinq Dragons de noms différents autres que Tiamat (608.2c, 701.23).
module.exports=async(W,h)=>{
  const hand=()=>h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(', ')`);
  const run=async(cast)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of ['p1']){S.players.find(x=>x.id===p).zones.hand=[];S.players.find(x=>x.id===p).zones.library=[];}0`);
    for(const n of ['Shivan Dragon','Shivan Dragon','Furnace Whelp','Dragonlord Atarka','Ancient Brass Dragon','Tiamat','Grizzly Bears','Serra Angel','Thundermaw Hellkite','Goldspan Dragon'])await h.add(n,'library','p1');
    await h.add('Tiamat','hand','p1');
    await h.jsa(`const e=Z('p1','hand').find(x=>x.card.name==='Tiamat');takeCard(e.id);const c=clone(await dbCard('Tiamat'));const p=addPerm(c,'p1',${cast?"{castBy:'p1',castFrom:'hand',castByYou:1,enteredTurn:S.turn,owner:'p1'}":"{enteredTurn:S.turn,owner:'p1'}"});S.pending=[];S.stack=[];emit({type:'etb',uid:p.uid},compute(S).X);pushPending();let g=0;while((S.stack.length||pick)&&g++<20){if(pick&&pick.mode==='choice'){const A={...pick.A};const q=pick.qs[pick.i];A[q.key]=q.key==='may'?'yes':q.opts.filter(o=>['Shivan Dragon','Furnace Whelp','Dragonlord Atarka','Ancient Brass Dragon','Tiamat'].includes(o[1])).map(o=>o[0]).slice(0,q.pickN);pick=null;resolveTop(A);}else resolveTop({});}return 1`);
  };
  await run(true);h.log('lancé : main',await hand());
  h.log(' bibliothèque',h.js(`Z('p1','library').length`));
  await run(false);h.log('non lancé : main',await hand());
};
