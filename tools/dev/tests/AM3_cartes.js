// Essence Filter (choix à la résolution), Eruth (pioche remplacée, 614.11), Eriette (auras et attaque).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>p.life=20);render();0`);
  const run=(n,ans)=>h.jsa(`const c=clone(await dbCard('${n}'));const so={uid:'sp',kind:'spell',name:c.name,controller:'p1',srcUid:null,src:{name:c.name,controller:'p1',colors:c.colors,types:c.types,kws:[]},params:{},ev:{}};runActions(c.spell.actions,so,compute(S).X,[],${JSON.stringify(ans)},'t');render();return 1`);
  const bf=()=>h.js(`S.perms.map(p=>p.card.name).sort().join(', ')`);
  for(const i of ['0','1']){reset();await h.add('Glorious Anthem','battlefield','p1');await h.add('Exploration','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');await run('Essence Filter',{'gc:':i,'gc:0':i});h.log('Filter choix',i,':',await bf());}
  reset();await h.add('Eruth, Tormented Prophet','battlefield','p1');
  const n=()=>h.js(`['hand','exile','library'].map(z=>Z('p1',z).length).join('/')`);
  for(const c of ['Forest','Island','Mountain','Plains','Swamp','Forest'])await h.add(c,'library','p1');
  const a=await n();h.js(`drawP('p1',2);render();0`);h.log('Eruth main/exil/biblio',a,'->',await n());
  h.log('cartes jouables par permission',h.js(`S.emblems.map(e=>(e.cards||[]).length).join(',')`));
  h.js(`drawP('p2',0);Z('p1','library').length=0;drawP('p1',1);0`);h.log('biblio vide : défaite ?',h.js(`!!P_('p1').drewEmpty`));
  reset();await h.add('Eriette of the Charmed Apple','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p2');const b2=await h.add('Hill Giant','battlefield','p2');
  await h.add('Rancor','exile','p1');
  await h.jsa(`const r=await dbCard('Rancor');for(const [t,c] of [['${b}','p1'],['${b2}','p2']]){const u=addPerm(clone(r),c);const q=S.perms.find(x=>x.uid===(u?.uid||u))||S.perms[S.perms.length-1];q.attachedTo=t;}S.active='p2';render();return 1`);
  const atk=u=>h.js(`(atkSel={'${u}':'p1'},attackIssues(compute(S).X).length)`);
  h.log('attaque : enchanté par mon aura',await atk(b),'; par la sienne',await atk(b2));h.js(`atkSel={};0`);
};
