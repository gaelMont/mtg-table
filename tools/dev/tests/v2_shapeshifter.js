// Escaped Shapeshifter : capacités accordées seulement si un adversaire contrôle une créature qui l'a (autre qu'un Escaped Shapeshifter) ; Liliana's Scorn : nom avec virgule
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  const e=await h.add('Escaped Shapeshifter','battlefield','p1');
  const kws=()=>h.js(`const o=compute(S).X.objs['${e}'];o.abilities.filter(a=>a.kind==='keyword').map(a=>a.name).join(',')||'aucun'`);
  h.log('seul :',await kws());
  const b=await h.add('Grizzly Bears','battlefield','p2');
  h.log('ours adverse :',await kws());
  const f=await h.add('Pegasus Charger','battlefield','p2');
  h.log('pégase adverse (vol, première frappe) :',await kws());
  const m=await h.add('Escaped Shapeshifter','battlefield','p2');
  h.js(`S.perms=S.perms.filter(x=>x.uid!=='${f}');0`);
  h.log('seul autre Escaped Shapeshifter adverse :',await kws());
  const own=await h.add('Serra Angel','battlefield','p1');
  h.log('vol chez soi seulement :',await kws());
  await h.add('Akroma, Angel of Fury','battlefield','p2');
  h.log('Akroma adverse (vol, piétinement, pas toutes les couleurs) :',await kws());
  h.log('filtre « ; » : ',h.js(`match(compute(S).X.objs['${b}'],{name:'Grizzly Bears'},compute(S).X,{controller:'p2'})`),h.js(`filtDesc({name:'Liliana; Death Mage'})`));
};
