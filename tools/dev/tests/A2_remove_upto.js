// Heartless Act : jusqu'à trois marqueurs au total (tous types), mode détruire limité aux créatures sans marqueur.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');const w=await h.add('Colossal Dreadmaw','battlefield','p2');
  await h.add('Heartless Act','hand','p1');
  h.js(`S.perms.find(p=>p.uid==='${b}').counters={'+1/+1':2,'stun':2};render();0`);
  const legal=u=>h.js(`(()=>{const c=Z('p1','hand')[0].card;return match(R.X.objs['${u}'],c.spell.modes[0].target,R.X,{controller:'p1'})})()`);
  h.log('détruire : Bears avec marqueurs',legal(b),'Dreadmaw sans',legal(w));
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,Z('p1','hand')[0].id);pick.modeSel=[1];pick.sel={'0':['${b}']};render();doStack();resolveTop();0`);
  for(let g=0;g<5&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.log(' ?',q.q.split(' : ')[1]);h.js(`answer(['${g?q.opts[0][0]:'1'}'])`);}
  h.log('restent',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${b}').counters)`));
};
