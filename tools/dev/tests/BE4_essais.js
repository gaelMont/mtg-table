// Forbidden Ritual (processus répété), Guidelight Pathmaker (refus de chercher), Flitwing hors résolution (614.1a)
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0});0`);
  const names=(z,p)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join()||'-'`);
  const perms=()=>h.js(`S.perms.map(p=>p.card.name).join()||'-'`);
  // Forbidden Ritual
  clr();const a=await h.add('Grizzly Bears'),b=await h.add('Hill Giant'),c=await h.add('Forest','battlefield','p2');await h.add('Island','hand','p2');
  const acts=JSON.stringify((await h.jsa(`return (await dbCard('Forbidden Ritual')).spell.actions`)));
  h.js(`S.stack.push({uid:'r',kind:'ability',controller:'p1',name:'Forbidden Ritual',params:{},remembered:[],units:[{targets:[],actions:${acts},parts:[],duration:'eot'}]});resolveTop();0`);
  const vie=()=>h.js(`P_('p2').life`);const v0=vie();
  const step=(act,id)=>h.js(`loopStep('${act}',{id:'${id||''}'});0`);
  step('loopstop');h.log('Ritual : arrêt avant tout sacrifice refusé',h.js(`!!S.loop`),h.js(`/loopstop/.test(loopHTML())`));
  step('loopput',a);step('loopput',c);h.log('  adversaire sacrifie : PV perdus',v0-vie(),'| permanents',perms());
  step('loopput',b);step('loopput',h.js(`Z('p2','hand')[0].id`));h.log('  adversaire défausse : PV perdus',v0-vie(),'| main p2',names('hand','p2'));
  h.log('  arrêt proposé ensuite',h.js(`/loopstop/.test(loopHTML())`));
  const d=await h.add('Grizzly Bears');step('loopput',d);step('loopno');step('loopstop');h.log('  refus : PV perdus',v0-vie(),'| processus',h.js(`S.loop?S.loop.kind:'fini'`));
  // Guidelight Pathmaker : chercher ou non
  for(const rep of ['cherche','refuse']){clr();await h.add('Sol Ring','library');for(let i=0;i<3;i++)await h.add('Forest','library');
    const g=await h.add('Guidelight Pathmaker');h.js(`emit({type:'etb',uid:'${g}'});pushPending();0`);
    const r=h.js(`(()=>{const top=()=>Z('p1','library').map(e=>e.id).join();const o=top();const sh=shuffleLib;let n=0;shuffleLib=p=>{n++;sh(p);};let opts='';resolveTop();if(pick){const q=pick.qs[0];opts=q.opts.map(x=>x[1]).join(' / ');const A={};A[q.key]=[q.opts.find(x=>'${rep}'==='refuse'?x[0]==='__nosearch':x[1]==='Sol Ring')[0]];pick=null;resolveTop(A);}shuffleLib=sh;return opts+' | mélanges '+n;})()`);
    h.log('Guidelight',rep,':',r,'| permanents',perms(),'| pile',h.js(`S.stack.length`));}
  // Flitwing : jetons créés par une action du joueur, hors résolution de la pile
  for(const rep of ['y','n']){clr();await h.add('Flitwing, Lyev Detective');
    const q=h.js(`topRun(()=>runActions([{do:'token',name:'tk:c_a_treasure_sac',n:2}],{controller:'p1',name:'essai',params:{},remembered:[]},compute(S).X,[],{},'h'));pick?pick.qs[0].q:'aucune question'`);
    const avant=perms();h.js(`if(pick){answer('${rep}');}0`);h.log('Flitwing',rep,':',q,'| avant',avant,'| après',h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name).join()`));}
};
