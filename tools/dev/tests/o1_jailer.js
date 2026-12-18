// Yixlid Jailer : les cartes des cimetières perdent leurs capacités (flashback, dredge, déclencheurs depuis le cimetière) (604.1)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const dr=await h.add('Dread Return','graveyard','p1');
  const gt=await h.add('Golgari Grave-Troll','graveyard','p1');
  const bg=await h.add('Bloodghast','graveyard','p1');
  const state=async()=>{const e=`(id=>locate(id).e)`;h.js(`S.pending=[];S.stack=[];0`);const land=await h.add('Forest','battlefield','p1');
    const r=h.js(`(()=>{const e=id=>locate(id).e;const fb=gAbil(e('${dr}').card).some(a=>a.kind==='keyword'&&/^flashback/i.test(a.name||''));
    emit({type:'etb',uid:'${land}'});return 'flashback '+fb+', dredge '+dredgeN(e('${gt}'))+', Bloodghast déclenché '+(S.pending.length+S.stack.length)})()`);
    h.js(`S.perms=S.perms.filter(p=>p.uid!=='${land}');S.pending=[];0`);return r;};
  h.log('sans Jailer :',await state());
  await h.add('Yixlid Jailer','battlefield','p2');
  h.log('avec Jailer :',await state());
  h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Yixlid Jailer');S.pending=[];0`);
  h.log('Jailer parti :',await state());
};
