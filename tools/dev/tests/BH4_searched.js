// Toutes les recherches émettent « searched » (701.23) : Shimian Specter (zoneAll), Sunforger (processus), Jace -8 (le contrôleur cherche).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.ts={};S.active='p1';S.phase='main1';for(const p of S.players){p.life=40;for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;}window.__s=[];if(!window.__e){window.__e=emit;emit=function(ev,X){if(ev.type==='searched')window.__s.push(ev.player+'>'+ev.owner);return window.__e(ev,X);};}0`);
  const run=(acts)=>h.js(`(()=>{const so={uid:'s1',kind:'ability',name:'test',text:'',controller:'p1',srcUid:null,units:[],params:{}};const A={};for(let i=0;i<8;i++){try{return runActions(${acts},so,compute(S).X,[],A,'t').join(' / ')}catch(e){if(!e.__need)throw e;const q=e.__need;A[q.key]=q.opts?q.opts.map(o=>o[0]).filter(v=>v!=='__nosearch').slice(0,q.pickN||1):['yes'];}}return 'boucle'})()`);
  await h.jsa(`window.__c={};for(const n of ['Shimian Specter','Sunforger','Jace, Architect of Thought'])window.__c[n]=await dbCard(n);return 1`);
  const shim=`window.__c['Shimian Specter'].abilities.find(a=>a.do).do.filter(d=>d.do==='zoneAll').map(d=>({...d,who:'opps',filter:{}}))`;
  const sun=`window.__c['Sunforger'].activations[1].actions`;
  reset();await h.add('Forest','library','p2');
  run(shim);h.log('Shimian :',h.js(`__s.join()`),'exil p2',h.js(`Z('p2','exile').length`));
  reset();await h.add('Lightning Bolt','library','p1');
  run(sun);h.log('Sunforger :',h.js(`__s.join()`),'à lancer',h.js(`(S.loop?.castable||[]).length`));
  reset();await h.add('Stranglehold','battlefield','p2');await h.add('Lightning Bolt','library','p1');
  h.log(run(sun).slice(0,80));h.log('Sunforger sous Stranglehold :',h.js(`__s.join()||'aucun'`),!!h.js(`S.loop`));
  reset();await h.add('Stranglehold','battlefield','p2');await h.add('Forest','library','p2');await h.add('Forest','graveyard','p2');
  run(shim);h.log('Shimian sous Stranglehold :',h.js(`__s.join()||'aucun'`),'exil p2',h.js(`Z('p2','exile').length`),'biblio',h.js(`Z('p2','library').length`));
  const jace=`window.__c['Jace, Architect of Thought'].activations[2].actions.slice(0,1)`;
  reset();await h.add('Sol Ring','library','p1');await h.add('Sol Ring','library','p2');
  run(jace);h.log('Jace -8 :',h.js(`__s.join()`));
};
