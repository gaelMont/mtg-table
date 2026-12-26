// Skullmulcher (702.82b), Skemfar Shadowsage (type de créature le plus représenté), Skizzik (603.4, non kické)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;});render();0`);
  const rep=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0];h.js(`answer(${JSON.stringify(v)})`);}};
  const cast=async(n,extra='')=>{const id=await h.add(n,'hand','p1');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');pick.autopay=false;${extra};render();doStack();resolveTop();render();0`);};
  reset();await h.add('Grizzly Bears','battlefield','p1');await h.add('Raging Goblin','battlefield','p1');
  await cast('Skullmulcher');rep();h.js(`pushPending();render();0`);h.js(`resolveTop();render();0`);
  h.log('Skullmulcher : pioche',h.js(`Z('p1','hand').length`),'| marqueurs',h.js(`S.perms.find(p=>p.card.name==='Skullmulcher').counters['+1/+1']`));
  for(const m of [0,1]){reset();
    for(const n of ['Llanowar Elves','Elvish Mystic','Grizzly Bears','Universal Automaton'])await h.add(n,'battlefield','p1');await h.add('Llanowar Elves','battlefield','p2');
    await cast('Skemfar Shadowsage');h.js(`S.pending[0].mode=${m};pushPending();render();0`);/* mode choisi avant mise sur la pile (603.3c) */
    h.js(`S.stack.length&&resolveTop();render();0`);
    h.log('Shadowsage mode',m,': PV p1',h.js(`P_('p1').life`),'p2',h.js(`P_('p2').life`));}
  for(const k of [false,true]){reset();await cast('Skizzik',`pick.kicked=${k}`);h.js(`S.phase='end';emit({type:'step',step:'end',player:'p1'});render();0`);
    h.js(`if(S.pending.length)pushPending();render();if(S.stack.length)resolveTop();render();0`);
    h.log('Skizzik kické',k,': reste',h.js(`S.perms.some(p=>p.card.name==='Skizzik')`));}
};
