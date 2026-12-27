// Beseech the Mirror : cherche, exile face cachée ; marchandé, lancement gratuit si VM <= 4, sinon en main.
module.exports=async(W,h)=>{
  const answerAll=pick_=>{let n=0;while(h.js(`!!pick&&!!pick.qs`)&&n++<5){const q=h.js(`pick.qs[pick.i||0]`);const o=q.opts.find(x=>x[1]===pick_)||q.opts[0];h.js(`answer(${JSON.stringify(q.pickN?[o[0]]:o[0])})`);}};
  const run=async(nom,barg,lancer)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S._loopHalt=null;pick=null;S.active='p1';S.phase='main1';for(const z of ['hand','exile','library','graveyard'])P_('p1').zones[z]=[];0`);
    await h.add(nom,'library','p1');
    await h.jsa(`const c=clone(await dbCard('Beseech the Mirror'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false,optPaid:${barg?"['bargain']":'[]'}});resolveTop();return 1`);
    answerAll(nom);
    h.log(nom,barg?'(marchandé)':'(non marchandé)',': lancement proposé',h.js(`!!(S.loop&&S.loop.kind==='counterPlay')`),'| face cachée',h.js(`Z('p1','exile').some(e=>e.faceDown)`));
    if(h.js(`!!(S.loop&&S.loop.kind==='counterPlay')`)){
      if(lancer){h.js(`const id=S.loop.castable[0];openCheck(Z('p1','exile').find(e=>e.id===id).card,'p1','zcast',null,0,id);if(pick)doStack();0`);answerAll();}
      h.js(`if(S.loop)loopStep('loopstop',{});0`);
    }
    h.log('  pile',h.js(`S.stack.map(x=>x.name).join(',')||'vide'`),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'vide'`),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')||'vide'`));
  };
  await run('Grizzly Bears',true,true);await run('Grizzly Bears',true,false);await run('Grizzly Bears',false);await run('Hill Giant',true,false);await run('Shivan Dragon',true);
};
