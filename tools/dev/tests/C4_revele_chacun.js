// Duskmantle Seer : chaque joueur perd la valeur de mana de SA carte révélée puis la prend en main.
module.exports=async(W,h)=>{
  const run=async(a,b)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0;S.players.find(q=>q.id===p).life=20});0`);
    if(a)await h.add(a,'library','p1');if(b)await h.add(b,'library','p2');
    const u=await h.add('Duskmantle Seer');
    h.js(`emit({type:'step',step:'upkeep',player:'p1',active:'p1'},compute(S).X);S.active='p1';pushPending();resolveTop();0`);
    h.log(a||'vide',b||'vide','vies',h.js(`S.players.slice(0,2).map(p=>p.life).join('/')`),'mains',h.js(`Z('p1','hand').length+'/'+Z('p2','hand').length`));
  };
  await run('Craw Wurm','Grizzly Bears');await run('Grizzly Bears',null);
};
