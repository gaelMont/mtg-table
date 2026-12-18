// Sunforger : coût « détacher » (118.3), puis recherche d'un éclair rouge ou blanc de VM 4 maximum, lancé sans payer (608.2g), puis mélange
module.exports=async(W,h)=>{
  const sf=await h.add('Sunforger','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  for(const n of ['Lightning Bolt','Swords to Plowshares','Counterspell','Lightning Helix','Wrath of God','Fireblast','Settle the Wreckage','Fireball'])await h.add(n,'library','p1');
  h.js(`S.active='p1';S.phase='main1';S.stack=[];const p=S.perms.find(x=>x.uid==='${sf}');p.tapped=false;0`);
  const chk=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${sf}');const c=p.card;const act=c.activations[1];pick={mode:'ability',card:c,player:'p1',srcUid:p.uid,act};const t=timing(c,'p1','ability',act,p.uid);pick=null;return t.ok?'autorisé':'interdit : '+t.L.filter(x=>x[0]==='no').map(x=>x[1].slice(0,50)).join('|')})()`);
  h.log('non attaché :',await chk());
  h.js(`S.perms.find(x=>x.uid==='${sf}').attachedTo='${bear}';0`);
  h.log('attaché :',await chk());
  h.log('force de l\'ours équipé :',h.js(`compute(S).X.objs['${bear}'].p`));
  // résolution : la liste des cartes lançables
  h.js(`const p=S.perms.find(x=>x.uid==='${sf}');const e=p.card.activations[1];p.attachedTo=null;S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Sunforger',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=[];pick=null;resolveTop(A);}0`);
  h.log('lançables :',h.js(`S.loop?(S.loop.castable||[]).map(id=>locate(id).e.card.name).sort().join(', '):'aucun processus'`));
  h.log('zone du processus :',h.js(`S.loop?S.loop.zone+' / n='+S.loop.n+' / gratuit='+S.loop.castFree:'-'`));
  h.js(`loopStep('loopstop',{});0`);
  h.log('fin du processus :',h.js(`S.loop?'toujours en cours':'terminé'`),'| mélange :',h.js(`(S.log||[]).slice(-6).some(l=>/mélange/.test(typeof l==='string'?l:JSON.stringify(l)))`));
};
