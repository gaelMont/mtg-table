// Asmodeus : chaque pioche exile la carte du dessus face cachée ; {B} renvoie ces cartes et coûte autant de PV.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const e of [...Z('p1','library'),...Z('p1','hand')])takeCard(e.id);0`);
  for(let i=0;i<5;i++)await h.add('Swamp','library','p1');
  const u=await h.add('Asmodeus the Archfiend','battlefield','p1');
  const st=()=>h.js(`JSON.stringify({main:Z('p1','hand').length,bib:Z('p1','library').length,exil:Z('p1','exile').filter(e=>e.exiledWith==='${u}'&&e.faceDown).length,vus:Z('p1','exile').filter(e=>e.lookBy).length,PV:P_('p1').life,perdu:!!P_('p1').drewEmpty})`);
  const act=i=>h.js(`const p=S.perms.find(x=>x.uid==='${u}');const c=p.card;const ab=c.activations[${i}];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:ab.label,card:c,controller:'p1',owner:'p1',srcUid:p.uid,units:[{...unitOf(ab,''),targets:[],targets2:[]}],params:{}});resolveTop();render();0`);
  h.js(`drawP('p1',1);render();0`);h.log('1 pioche',st());
  act(0);h.log('piocher 7 (4 cartes en bibliothèque)',st());
  act(1);h.log('{B}',st());
};
