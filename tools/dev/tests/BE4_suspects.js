// Suspects d'oracle (Treasure Chest à Deathpact Angel) : facultatifs, coûts, restrictions de lancement
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.combat=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0});0`);
  const z=(n,p='p1')=>h.js(`Z('${p}','${n}').map(e=>e.card.name).join()||'-'`);
  const perms=()=>h.js(`S.perms.map(p=>p.card.name).join()||'-'`);
  // exécute les actions d'une capacité ; rep : id de question (préfixe) -> réponse
  const run=async(expr,rep={},src='')=>{const acts=JSON.stringify(await h.jsa(`return ${expr}`));return h.js(`(()=>{const vu=[];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',controller:'p1',name:'essai',srcUid:'${src}'||null,params:{},remembered:[],units:[{targets:[],actions:${acts},parts:[],duration:'eot'}]});const A={};resolveTop();for(let i=0;i<6&&pick&&pick.qs;i++){for(const q of pick.qs){const k=q.key.split(':')[0];const o=q.opts||q.a||[];const w=(${JSON.stringify(rep)})[k];A[q.key]=w==='1'?[o[0][0]]:w!==undefined?w:q.a?o[0][0]:[];vu.push(k);}pick=null;resolveTop(A);}return vu.join();})()`);};
  // Treasure Chest, 20 : l'artefact trouvé peut aller en main plutôt que sur le champ de bataille
  for(const rep of ['y','n']){clr();await h.add('Sol Ring','library');h.js(`window.__rn=rollN;rollN=()=>[20];0`);
    const vu=await run(`(await dbCard('Treasure Chest')).activations[0].actions`,{z:'1',mr:rep==='y'?'yes':'no'});h.js(`rollN=window.__rn;0`);h.log('Chest 20',rep,':',vu,'| terrain',perms(),'| main',z('hand'));}
  // Ashcoat : moins de quatre cartes, le coût de meule ne peut pas être payé (701.17b)
  for(const n of [3,4]){clr();await h.add('Typhoid Rats','graveyard');for(let i=0;i<n;i++)await h.add('Forest','library');
    const vu=await run(`(await dbCard('Ashcoat of the Shadow Swarm')).abilities[2].do`,{pay:'yes',z:'1'});h.log('Ashcoat',n,'cartes :',vu,'| main',z('hand'),'| biblio',h.js(`Z('p1','library').length`));}
  // Captain of the Mists : « vous pouvez engager ou dégager » permet de ne rien faire
  clr();const t=await h.add('Grizzly Bears');h.log('Captain',h.js(`(()=>{const so={controller:'p1',name:'x',text:'You may tap or untap target permanent.',params:{},remembered:[]};const qs=[];qAct({do:'tapOrUntap'},so,compute(S).X,[],'k',qs);return qs[0].a.map(a=>a[0]).join();})()`));
  // Bonny Pall : Beau mesure les terrains
  clr();await h.add('Forest');await h.add('Forest');await run(`(await dbCard('Bonny Pall, Clearcutter')).abilities[1].do`);h.log('Beau',h.js(`(()=>{const o=Object.values(compute(S).X.objs).find(o=>o.name==='Beau');return o?o.p+'/'+o.t:'absent'})()`));
  // Restrictions de lancement
  clr();const at=await h.add('Grizzly Bears','battlefield','p2');
  const peut=async(n)=>{await h.add(n,"hand");return h.js(`(()=>{const c=Z('p1','hand').find(e=>e.card.name===${JSON.stringify(n)}).card;return String(!c.castCond||!!cond(c.castCond,compute(S).X,{controller:'p1',src:null}))+' '+(c.castPhases||[]).join()+' '+(c.castIfAttacked||0)})()`);};
  h.log('Confront sans attaquant',await peut('Confront the Assault'));
  h.js(`S.combat={attackers:{'${at}':'p1'}};0`);h.log('Confront attaqué',await peut('Confront the Assault'),'| Blade',await peut("Assassin's Blade"),'| Unsummoning',await peut('Command of Unsummoning'));
  // Deathpact Angel : le jeton ramène l'Ange depuis le cimetière
  clr();await h.add('Deathpact Angel','graveyard');const c=await run(`(await dbCard('Deathpact Angel')).abilities[1].do`);
  await run(`DBTOK['tk:wb_1_1_cleric_deathpact'].activations[0].actions`,{z:'1'});h.log('Deathpact',perms(),'| cimetière',z('graveyard'));
};
