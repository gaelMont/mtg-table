// Aether Snap : tous les marqueurs retirés de tous les permanents, puis jetons exilés.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Basri Ket','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${a}').counters={'+1/+1':2,stun:1};addPerm({...clone(dbCard?cardByName('Grizzly Bears'):{}),name:'Ours jeton',token:true},'p2');render();0`);
  await h.jsa(`const c=clone(await dbCard('Aether Snap'));S.stack.push({uid:'sn',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false});resolveTop();return 1`);
  h.log(h.js(`'marqueurs='+S.perms.reduce((t,p)=>t+Object.values(p.counters).reduce((x,y)=>x+y,0),0)+' jetons='+S.perms.filter(p=>p.card.token).length+' cartes='+S.perms.map(p=>p.card.name).sort().join(', ')`));
};
