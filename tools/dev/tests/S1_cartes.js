// Spider-Sense (contre un éphémère, un rituel ou une capacité déclenchée), Spider-Man 2099 (608.2b, 603.4 : jeu hors de la main), Spectral Steel (renvoi depuis le cimetière).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts.castL={};S.ts.otherLands={};S.landsPlayed=0;S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{P_(p).life=40;for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});R={X:compute(S).X};0`);
  // Spider-Sense : légalité des cibles
  reset();
  const sense=await h.add('Spider-Sense','hand','p1');
  for(const [n,k] of [['Lightning Bolt','spell'],['Divination','spell'],['Grizzly Bears','spell'],['X','trigger'],['Y','ability']]){
    const r=await h.jsa(`const c=await dbCard(${JSON.stringify(n.length>1?n:'Grizzly Bears')});const cs=await dbCard('Spider-Sense');S.stack=[{uid:'t1',kind:'${k}',name:c.name,card:c,controller:'p2',units:[]}];return legalAny('S:t1',cs.spell.target,{controller:'p1'},compute(S).X,'me').ok;`);
    h.log('cible',k,n,r);
  }
  // Spider-Man 2099 : déclenchement à l'étape de fin
  const end=(t)=>{h.js(`S.pending=[];S.stack=[];emit({type:'step',step:'end',player:'p1'});0`);h.log(t,'déclencheurs',h.js(`S.pending.length+S.stack.length`));};
  reset();await h.add('Spider-Man 2099','battlefield','p1');
  end('rien joué');
  const playLand=async z=>{const id=await h.add('Island',z,'p1');h.js(`openCheck(Z('p1','${z}').find(e=>e.id==='${id}').card,'p1','land',null,null,'${id}');pick.force=true;render();doStack();0`);};
  await playLand('hand');end('terrain de la main');
  h.js(`S.landsPlayed=0;0`);await playLand('graveyard');end('terrain du cimetière');
  h.js(`S.pending[0].sel=['P:p2'];pushPending();while(S.stack.length&&!pick)resolveTop();0`);
  h.log('vie p2',h.js(`P_('p2').life`));
  h.js(`S.ts.otherLands={};S.ts.castL={p1:[{castFrom:'hand'}]};0`);end('sort de la main');
  h.js(`S.ts.castL={p1:[{castFrom:'exile'}]};0`);end('sort depuis exil');
  // sort réellement lancé depuis le cimetière (flashback)
  h.js(`S.ts.castL={};0`);const f=await h.add('Think Twice','graveyard','p1');for(let i=0;i<3;i++)await h.add('Island','library','p1');
  h.js(`openCheck(Z('p1','graveyard').find(e=>e.id==='${f}').card,'p1','cast',null,null,'${f}');pick.force=true;render();doStack();S.stack=[];0`);
  h.log('castFrom',h.js(`(S.ts.castL.p1||[]).map(c=>c.castFrom).join()`));end('flashback');
  // Spectral Steel
  reset();
  const st=await h.add('Spectral Steel','graveyard','p1'),a=await h.add('Pacifism','graveyard','p1'),b=await h.add('Short Sword','graveyard','p1'),c=await h.add('Grizzly Bears','graveyard','p1'),d=await h.add('Short Sword','graveyard','p2');
  h.js(`openCheck(Z('p1','graveyard').find(e=>e.id==='${st}').card,'p1','zact',null,0,'${st}');0`);
  for(const [n,id] of [['elle-même',st],['Pacifism',a],['Short Sword',b],['Grizzly Bears',c],['Short Sword adverse',d]])
    h.log('cible',n,h.js(`legalAny('Z:${id}',pick.act.target,pick.src,compute(S).X,'me').ok`));
  h.js(`pick.sel={'0':['Z:${b}']};pick.force=true;render();doStack();while(S.stack.length&&!pick)resolveTop();0`);
  h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`),'exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`));
};
