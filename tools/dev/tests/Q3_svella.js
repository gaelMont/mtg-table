// Svella : regarde quatre, lance un sort gratuitement, le reste au-dessous ; jeton Icy Manalith
module.exports=async(W,h)=>{
  for(const c of ['cast','non']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['library','graveyard','exile','hand'])Z(p.id,z).length=0});0`);
    await h.add('Svella, Ice Shaper');
    for(const n of ['Forest','Llanowar Elves','Grizzly Bears','Mountain','Island'])await h.add(n,'library','p1');
    const run=(i)=>h.jsa(`const p=S.perms.find(x=>x.card.name==='Svella, Ice Shaper');const ab=p.card.activations[${i}];S.stack.push({uid:'t1',kind:'ability',name:p.card.name,text:ab.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,ev:null,units:[{...unitOf({actions:ab.actions},''),targets:[],targets2:[]}],params:{},forced:false});resolveTop();render();return 1`);
    const st=()=>h.js(`'biblio '+Z('p1','library').map(e=>e.card.name)[0]+' (dessus, '+Z('p1','library').length+') | fond '+Z('p1','library').slice(1).map(e=>e.card.name).sort().join(',')+' | pile '+(S.stack.map(x=>x.name).join(',')||'-')+' | lançables '+(S.loop?S.loop.castable.length:'-')`);
    await run(1);h.log(c,':',st());
    if(c==='cast')h.js(`const id0=S.loop.castable[0];openCheck(locate(id0).e.card,'p1','cast',null,null,id0);doStack();0`);
    h.js(`if(S.loop)loopStep('loopstop',{});render();0`);h.log('  après :',st());
    if(c==='non'){await run(0);h.log('jeton :',h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name+' '+(p.card.super||[]).join()+' '+(p.card.activations||[]).length+' cap. '+(p.card.mana?'mana':'')).join()`));}
  }
};
