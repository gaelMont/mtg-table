// Valgavoth's Onslaught (manifester X fois puis X marqueurs), Vaan (lancer en payant, sinon Trésor), Urza's Workshop (métalcraft).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;p.pool={};for(const z of ['library','graveyard','exile','hand'])Z(p.id,z).length=0});render();0`);
  for(const X of [0,1,2]){
    reset();for(let i=0;i<6;i++)await h.add('Grizzly Bears','library','p1');
    await h.jsa(`const c=clone(await dbCard("Valgavoth's Onslaught"));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{X:${X}},fromZone:'hand',fromHand:true});resolveTop();return 0`);
    for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`answer([pick.qs[pick.i].opts[0][0]]);0`);
    h.log('Onslaught X='+X,':',h.js(`S.perms.filter(p=>p.faceDown).map(p=>{const o=compute(S).X.objs[p.uid];return o.p+'/'+o.t}).join()||'aucune'`),'| cimetière',h.js(`Z('p1','graveyard').length`));
  }
  const tres=()=>h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name).join()||0`);
  const fire=(i,ev)=>h.jsa(`const p=S.perms.find(x=>x.card.name==='Vaan, Street Thief');const ab=p.card.abilities[0];S.stack.push({uid:'t1',kind:'ability',name:p.card.name,text:ab.text,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,ev:{type:'damagedOnce',player:'p2',toPlayer:'p2'},units:[{...unitOf({actions:ab.do},''),targets:[],targets2:[]}],params:{},forced:false});resolveTop();render();return 1`);
  for(const [top,mode] of [['Llanowar Elves','cast'],['Llanowar Elves','non'],['Forest','terrain']]){
    reset();const v=await h.add('Vaan, Street Thief');await h.add(top,'library','p2');await fire();
    h.log('Vaan',mode,': lançables',h.js(`S.loop?S.loop.castable.length+(S.loop.castFree?' gratuit':' payant'):0`));
    if(mode==='cast'){h.js(`S.players[0].pool={G:1};const id0=S.loop.castable[0];openCheck(locate(id0).e.card,'p1','cast',null,null,id0);doStack();0`);h.log('  à la pile',h.js(`S.stack.map(x=>x.name+' '+x.kind+' '+(x.text||'').slice(0,30)).join(' ; ')`),'| att.',h.js(`S.pending.length`));}
    h.js(`if(S.loop)loopStep('loopstop',{});render();0`);
    h.log('  Trésors',tres(),'| exil p2',h.js(`Z('p2','exile').length`));
    if(mode==='cast'){h.js(`for(const p of S.pending.splice(0))S.stack.push({uid:'t9',kind:'ability',name:p.srcName,text:p.ab.text,card:S.perms[0].card,controller:'p1',src:S.perms[0],srcUid:'${v}',perm:null,ev:p.ev,units:[{...unitOf({actions:p.ab.do,affects:p.ab.affects},''),targets:[],targets2:[]}],params:{},forced:false});resolveTop();render();0`);h.log('  marqueurs sur Vaan',h.js(`S.perms.find(p=>p.uid==='${v}').counters?.['+1/+1']||0`));}
  }
  for(const nArt of [2,3]){
    reset();const u=await h.add("Urza's Workshop");await h.add("Urza's Mine");for(let i=0;i<nArt;i++)await h.add('Ornithopter');
    h.log('Workshop',nArt,'artefacts : mana',h.js(`const X=compute(S).X;const o=S.perms.find(p=>p.uid==='${u}');o.card.abilities.filter(a=>a.kind==='mana').map(a=>a.cond&&!cond(a.cond,X,{src:'${u}',controller:'p1'})?'interdit':manaUnits(a,X,'p1','${u}',null).join('')).join(' / ')`));
  }
};
