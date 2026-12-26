// Turn to Slag : 5 blessures à la créature ciblée et destruction des seuls Équipements attachés à elle.
module.exports=async(W,h)=>{
  h.js(`S.perms=S.perms.filter(p=>p.controller!=='p1'&&p.controller!=='p2');S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');
  h.js(`(()=>{const a=S.perms.find(p=>p.card.name==='Grizzly Bears'&&p.controller==='p2'),b=S.perms.find(p=>p.card.name==='Grizzly Bears'&&p.controller==='p1');S._a=a.uid;S._b=b.uid})();0`);
  for(const [n,p,t] of [['Short Sword','p2','_a'],['Bonesplitter','p1','_a'],['Swiftfoot Boots','p1','_b']]){await h.add(n,'battlefield',p);h.js(`S.perms.find(q=>q.card.name==='${n}').attachedTo=S.${t};0`);}
  await h.jsa(`const c=clone(await dbCard('Turn to Slag'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),targets:[S._a]}],params:{},forced:false});resolveTop();render();return 1`);
  h.log('champ de bataille',await h.js(`S.perms.map(p=>p.card.name+' '+p.controller).sort().join(', ')`));
  h.log('cimetières',await h.js(`['p1','p2'].map(p=>p+': '+Z(p,'graveyard').map(e=>e.card.name).sort().join(', ')).join(' / ')`));
};
