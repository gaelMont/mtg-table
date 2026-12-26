// Puca's Mischief : une première cible sans seconde légale n'est pas proposée (601.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';0`);
  await h.add("Puca's Mischief");const big=await h.add('Colossal Dreadmaw');await h.add('Sol Ring');await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.pending=[];S.phase='upkeep';emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);render();0`);
  h.log('premières cibles',h.js(`[...document.querySelectorAll('select[data-act="tgsel"] option,[data-act="tgpick"]')].map(e=>e.textContent.replace('Cible : ','')).filter(Boolean).sort().join()`));
};
