// Anya : +3/+3 par adversaire sous la moitié de ses PV de départ, indestructible tant qu'il y en a un (613, 700).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  const a=await h.add('Anya, Merciless Angel','battlefield','p1');
  const st=()=>h.js(`(()=>{const o=compute(S).X.objs['${a}'];return o.p+'/'+o.t+' ; indestructible '+(o.abilities||[]).some(x=>x.name==='Indestructible')})()`);
  const half=h.js(`(S.startLife||40)/2`);
  h.log('pile à la moitié :',(h.js(`S.players.find(p=>p.id==='p2').life=${half};0`),await st()));
  h.log('sous la moitié :',(h.js(`S.players.find(p=>p.id==='p2').life=${half}-1;0`),await st()));
  h.log('contrôleur seul bas :',(h.js(`S.players.find(p=>p.id==='p2').life=${half};S.players.find(p=>p.id==='p1').life=1;0`),await st()));
};
