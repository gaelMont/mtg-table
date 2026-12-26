// Daybreak Coronet : enchanter une créature qui porte une autre aura (303.4c, 704.5m).
module.exports=async(W,h)=>{
  const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p1');
  const [au,co]=await h.jsa(`const r=addPerm(clone(await dbCard('Rancor')),'p1');const c=addPerm(clone(await dbCard('Daybreak Coronet')),'p1');r.attachedTo='${a}';c.attachedTo='${a}';render();return [r.uid,c.uid]`);
  const ok=u=>h.js(`(()=>{const X=compute(S).X;const c=S.perms.find(p=>p.uid==='${co}').card;return match(X.objs['${u}'],c.enchant,X,{controller:'p1'})?'oui':'non'})()`);
  const st=()=>h.js(`(()=>{const X=compute(S).X;const o=X.objs['${a}'];return o.p+'/'+o.t+' | coronet '+(S.perms.some(p=>p.uid==='${co}')?'en jeu':'partie')})()`);
  h.log('cible avec aura',ok(a),'| sans aura',ok(b));
  h.js(`applySBA({});render();0`);h.log('avec Rancor :',st());
  h.js(`removePerm('${au}','gy',compute(S).X);0`);h.log('la Coronet ne compte pas pour elle-même :',h.js(`(()=>{const X=compute(S).X;return match(X.objs['${a}'],{types:['Creature'],otherAura:1},X,{src:'${co}',controller:'p1'})?'oui':'non'})()`));
  h.js(`applySBA({});render();0`);h.log('sans Rancor :',st());
};
