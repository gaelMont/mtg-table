// « choisissez un type de créature » : liste des types (205.3m), pas de saisie libre.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const u=await h.add("Vanquisher's Banner",'battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(p=>p.uid==='${u}'),compute(S).X);render();0`);
  const d=W.document;const sel=d.querySelector('select#chtext');
  h.log('liste :',!!sel,'| saisie libre :',!!d.querySelector('input#chtext'),'| Elf, Time Lord :',['Elf','Time Lord'].every(t=>[...sel.options].some(o=>o.value===t)),'| Forest :',[...sel.options].some(o=>o.value==='Forest'));
  h.js(`answer('Zombi');0`);h.log('type inexistant : question maintenue',h.js('!!pick'));
  sel.value='';h.js(`answer('elf');0`);h.log('choisi :',h.js(`S.perms.find(p=>p.uid==='${u}').params.chosenType`),'| fini',h.js('!pick'));
};
