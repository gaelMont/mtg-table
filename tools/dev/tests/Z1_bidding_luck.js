// Patriarch's Bidding (types choisis par chaque joueur, retour simultané), Parker Luck (pertes croisées), Pattern of Rebirth, Path to the World Tree
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}S.active='p1';S.phase='main1';pick=null;shuffleLib=function(){};0`);
  const drain=(ans)=>h.js(`(()=>{const A=${JSON.stringify(ans||[])};let i=0,g=0;const f=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];h_=q.q;const v=i<A.length?A[i++]:null;answer(v!==null?v:q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):[q.a[0][0]]);}};f();pushPending();f();while(S.stack.length&&g++<5){resolveTop();f();pushPending();f();}return 0})()`);
  const names=(pl,z)=>h.js(`Z('${pl}','${z}').map(e=>e.card.name).sort().join(',')`);
  const bf=()=>h.js(`S.perms.map(p=>p.card.name+'('+p.controller+')').sort().join(', ')`);
  const cast=async(n)=>{await h.add(n,'hand','p1');h.js(`(()=>{const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(n)});takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();})()`);};

  reset();
  for(const [p,n] of [['p1','Grizzly Bears'],['p1','Llanowar Elves'],['p1','Woodland Changeling'],['p2','Goblin Guide'],['p2','Llanowar Elves'],['p2','Serra Angel']])await h.add(n,'graveyard',p);
  await cast("Patriarch's Bidding");drain([['elf'],['Goblin']]);
  h.log('bidding bf:',bf());h.log('cimetières:',names('p1','graveyard'),'|',names('p2','graveyard'));

  reset();const pl=await h.add('Parker Luck');await h.add('Serra Angel','library','p1');await h.add('Grizzly Bears','library','p2');
  const trig=(T)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${pl}');const ab=p.card.abilities[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:ab.text,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf({actions:ab.do,target:ab.target,maxTargets:ab.maxTargets,minTargets:ab.minTargets},''),targets:${T},targets2:[]}],params:{},forced:false,thisAb:ab});resolveTop();})()`);
  trig(`['P:p1','P:p2']`);
  h.log('luck vie',h.js(`P_('p1').life+'/'+P_('p2').life`),'mains:',names('p1','hand'),'|',names('p2','hand'));

  reset();const bear=await h.add('Grizzly Bears','battlefield','p2');await h.jsa(`addPerm(await dbCard('Pattern of Rebirth'),'p1',{attachedTo:'${bear}'});return 0`);
  await h.add('Forest','library','p2');await h.add('Serra Angel','library','p2');await h.add('Llanowar Elves','library','p1');
  h.js(`removePerm('${bear}','gy',compute(S).X);render();pushPending();0`);
  h.js(`resolveTop();0`);h.log('pattern question:',h.js(`pick?pick.qs[pick.i].q:'aucune'`));h.js(`answer(['0']);0`);h.log('recherche:',h.js(`pick?pick.qs[pick.i].opts.map(o=>o[1]).join(','):'aucune'`));h.js(`pick&&answer([pick.qs[pick.i].opts[0][0]]);0`);h.js(`render();0`);
  h.log('pattern bf:',bf(),'; biblio p2:',names('p2','library'),'; p1:',names('p1','library'));

  for(const creature of [true,false]){reset();const path=await h.add('Path to the World Tree');const b=await h.add('Grizzly Bears','battlefield','p2');
    await h.add('Forest','library','p1');await h.add('Island','library','p1');
    h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${path}');const a=p.card.activations[0];const u=unitOf(a,a.label);S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...u,targets:['P:p2'],targets2:${creature?`['${b}']`:'[]'}}],params:{},forced:false,thisAb:null});removePerm('${path}','gy',compute(S).X);resolveTop();window.__u=u;})()`);h.js(`render();0`);
    h.log('path',creature?'avec':'sans','créature : min2',h.js(`__u.minT2`),'vie',h.js(`P_('p1').life+'/'+P_('p2').life`),'main',names('p1','hand'),'; bf:',bf());}
};
