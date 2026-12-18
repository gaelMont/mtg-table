// Rite of Flame : {R}{R} puis {R} par carte du même nom dans tous les cimetières (la carte est encore sur la pile)
module.exports=async(W,h)=>{
  const pool=()=>h.js(`JSON.stringify(poolOf('p1'))`);
  const cast=async()=>{
    await h.add('Rite of Flame','hand','p1');
    h.js(`S.pool=undefined;for(const k of Object.keys(poolOf('p1')))delete poolOf('p1')[k];const e=Z('p1','hand').find(x=>x.card.name==='Rite of Flame');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,owner:'p1',fromZone:'hand',fromHand:true,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  };
  await cast();h.log('cimetières vides',await pool());
  await h.add('Rite of Flame','graveyard','p1');await h.add('Rite of Flame','graveyard','p2');await h.add('Shock','graveyard','p2');
  await cast();h.log('3 dans les cimetières',await pool());
};
