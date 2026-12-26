// « arrive depuis un cimetière » (603.6a) : les capacités ne se déclenchent pas pour une arrivée depuis une autre zone.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];pick=null;S.active='p1';S.phase='main1';0`);
  const enter=async(n,z)=>{const id=await h.add(n,z,'p1');return h.js(`(()=>{const p=cardToBattlefield(takeCard('${id}').e,'p1',{});return S.pending.map(t=>t.srcName).sort().join(',')||'aucun'})()`);};
  for(const n of ['Phyrexian Dragon Engine','Canoptek Tomb Sentinel','Treacherous Pit-Dweller','Triarch Praetorian']){
    const r=[];for(const z of ['hand','graveyard']){reset();r.push(await enter(n,z));}h.log(n,'| main:',r[0],'| cimetière:',r[1]);}
  for(const n of ['Dredging Claw','River Kelpie','Flayer of the Hatebound','Prized Amalgam']){
    const r=[];for(const z of ['hand','graveyard']){reset();await h.add(n,n==='Prized Amalgam'?'graveyard':'battlefield','p1');r.push(await enter('Grizzly Bears',z));}h.log(n,'| ours de la main:',r[0],'| du cimetière:',r[1]);}
};
