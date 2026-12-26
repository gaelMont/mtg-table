// Reality Scramble (types partagés, 205.2a), Rags // Riches, Rakdos (pile ou face par créature), Raphael (carte de créature au cimetière).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';for(const p of ['p1','p2','p3'])if(P_(p))for(const z of ['library','hand','graveyard'])Z(p,z).length=0;0`);
  const answerAll=()=>{let n=0;while(h.js(`!!pick`)&&n++<10){const q=h.js(`pick.qs[pick.i]`);h.log(' question :',q.q);h.js(`answer(${JSON.stringify(q.opts?[q.opts[q.opts.length-1][0]]:'yes')})`);}};
  const cast=async(n,tg,back)=>{const id=await h.add(n,back?'graveyard':'hand','p1');h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}'${back?",'back'":''});0`);
    h.js(`pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);h.js(`resolveTop();0`);answerAll();};
  const perms=()=>h.js(`S.perms.map(p=>p.card.name+'@'+p.controller).sort().join(', ')`);
  const Zn=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(', ')`);
  const mana=()=>h.js(`P_('p1').pool={W:9,U:9,B:9,R:9,G:9,C:9};0`);
  reset();mana();
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  for(const n of ['Plains','Sol Ring','Colossal Dreadmaw','Swamp'])await h.add(n,'library','p1');
  await cast('Reality Scramble',bear);
  h.log('Scramble champ :',perms(),'| biblio dessus :',h.js(`Z('p1','library')[0].card.name`),'| nb',h.js(`Z('p1','library').length`));
  reset();mana();
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Hill Giant','battlefield','p2');
  await cast('Rags',null,true);
  h.js(`render();0`);h.log('Riches :',h.js(`S.perms.map(p=>p.card.name+' contrôlé par '+R.X.objs[p.uid].controller).sort().join(', ')`),'| exil :',Zn('exile'));
  reset();h.js(`S.ts.gyIn=[];Math.random=(()=>{let i=0;return()=>[0.9,0.1,0.9][i++%3];})();0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');await h.add('Darksteel Myr','battlefield','p2');await h.add('Raphael, Fiendish Savior','battlefield','p1');
  const r=await h.add('Rakdos, the Showstopper','hand','p1');mana();
  h.js(`openCheck(locate('${r}').e.card,'p1','cast',null,null,'${r}');render();doStack();0`);h.js(`resolveTop();pushPending();render();0`);answerAll();h.js(`resolveTop();0`);answerAll();
  h.log('Rakdos champ :',perms());
  const end=()=>{h.js(`S.stack=[];S.active='p2';enterStep('end');pushPending();0`);h.log('  pile :',h.js(`S.stack.map(x=>x.name).join(', ')||'vide'`));h.js(`while(S.stack.length&&!pick)resolveTop();0`);answerAll();};
  h.log('Raphael (carte de créature au cimetière) :');end();h.log('  champ :',perms());
  h.js(`S.ts.gyIn=[];0`);h.log('Raphael (aucune) :');end();
};
