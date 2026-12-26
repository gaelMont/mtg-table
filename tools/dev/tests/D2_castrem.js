// Descendants' Path et Dazzling Sphinx : lancer pendant la résolution la carte révélée ou exilée (608.2g).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['library','graveyard','exile','hand'])Z(p.id,z).length=0});render();0`);
  const run=(n,i,ev)=>h.jsa(`const p=S.perms.find(x=>x.card.name===${JSON.stringify(n)});const ab=p.card.abilities[${i}];S.stack.push({uid:'t1',kind:'ability',name:p.card.name,text:ab.text,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,ev:${ev},units:[{...unitOf({actions:ab.do},''),targets:[],targets2:[]}],params:{},forced:false});resolveTop();render();return 1`);
  const st=(pl)=>h.js(`'biblio '+Z('${pl}','library').map(e=>e.card.name).join(',')+' | exil '+(Z('${pl}','exile').map(e=>e.card.name).join(',')||'-')+' | pile '+(S.stack.map(x=>x.name).join(',')||'-')+' | lançables '+(S.loop?S.loop.castable.length:'aucun processus')`);
  const cast=()=>h.js(`const id0=S.loop.castable[0];openCheck(locate(id0).e.card,'p1','cast',null,null,id0);doStack();0`);
  const stop=()=>h.js(`if(S.loop)loopStep('loopstop',{});render();0`);
  for(const [top,ok] of [['Llanowar Elves','cast'],['Llanowar Elves','non'],['Grizzly Bears','pas de type commun']]){
    reset();await h.add("Descendants' Path",'battlefield','p1');await h.add('Elvish Mystic','battlefield','p1');await h.add('Forest','library','p1');await h.add(top,'library','p1');
    await run("Descendants' Path",0,'null');h.log(top,ok,':',st('p1'));
    if(ok==='cast')cast();stop();h.log('  après :',st('p1'));
  }
  for(const c of ['cast','non']){
    reset();await h.add('Dazzling Sphinx','battlefield','p1');for(const n of ['Forest','Lightning Bolt','Grizzly Bears'])await h.add(n,'library','p2');
    await run('Dazzling Sphinx',1,`{type:'damage',player:'p2'}`);h.log('Sphinx',c,':',st('p2'));
    if(c==='cast')cast();stop();h.log('  après :',h.js(`Z('p2','library').length+' cartes en biblio p2 | dessus '+Z('p2','library')[0].card.name`),'| exil',h.js(`Z('p2','exile').length`),'| pile',h.js(`S.stack.map(x=>x.name+' ('+x.controller+')').join(',')||'-'`));
  }
};
