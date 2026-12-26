// Abeyance : le joueur ciblé ne lance ni éphémère ni rituel et n'active que des capacités de mana, champ de bataille ou main.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  await h.add('Grizzly Bears','library','p1');
  const ab=await h.add('Abeyance','hand','p1');
  const t=await h.add('Prodigal Sorcerer','battlefield','p2');
  const elf=await h.add('Llanowar Elves','battlefield','p2');
  const can=(n,pid)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.active='${pid}';S.phase='main1';S.stack=[];pick={mode:'check',card:c,player:'${pid}',fromZone:'hand'};const t=timing(c,'${pid}','cast');pick=null;return t.L.some(x=>x[0]==='no'&&/Abeyance/.test(x[1]))?'interdit':'permis'`);
  const bf=()=>h.js(`(()=>{const X=compute(S).X;const a=S.perms.find(x=>x.uid==='${t}');pick={mode:'check',card:a.card,player:'p2'};const r=timing(a.card,'p2','ability',a.card.activations[0],'${t}');pick=null;return r.L.some(x=>x[0]==='no'&&/Abeyance/.test(x[1]))?'interdit':'permis'})()`);
  const cyc=()=>h.jsa(`const c=clone(await dbCard('Ash Barrens'));const a=gZA(c)[0];pick={mode:'check',card:c,player:'p2',fromZone:'hand'};const r=timing(c,'p2','zact',a);pick=null;return r.L.some(x=>x[0]==='no'&&/Abeyance/.test(x[1]))?'interdit':'permis'`);
  const mana=()=>h.js(`actBlocked(compute(S).X.objs['${elf}'],'p2',compute(S).X,true)?'interdit':'permis'`);
  h.log('avant : rituel',await can('Divination','p2'),'; capacité',bf(),'; recyclage',await cyc());
  h.js(`S.stack.push({uid:'so_a',kind:'spell',name:'Abeyance',card:Z('p1','hand')[0].card,controller:'p1',units:[{...unitOf(Z('p1','hand')[0].card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false});Z('p1','hand').length=0;resolveTop();0`);
  h.log('main p1',h.js(`Z('p1','hand').length`));
  h.log('p2 éphémère',await can('Lightning Bolt','p2'),'; rituel',await can('Divination','p2'),'; créature',await can('Grizzly Bears','p2'),'; p1 éphémère',await can('Lightning Bolt','p1'));
  h.log('p2 capacité',bf(),'; recyclage',await cyc(),'; mana',mana());
};
