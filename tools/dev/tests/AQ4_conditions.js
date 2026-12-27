// « Cast this spell only if … » (601.3) : refus sans la condition, accord avec.
module.exports=async(W,h)=>{
  const reset=(ph='main1',act='p1')=>h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};pick=null;S.active='${act}';S.phase='${ph}';for(const p of S.players)for(const z of ['hand','graveyard'])Z(p.id,z).length=0;0`);
  const ok=async n=>{const id=await h.add(n,'hand');return h.js(`(()=>{const c=Z('p1','hand').find(e=>e.id==='${id}').card;openCheck(c,'p1','cast',null,null,'${id}');const r=timing(c,'p1','cast').ok;pick=null;Z('p1','hand').length=0;return r;})()`)?'oui':'non';};
  const t=async(n,ph,act,prep)=>{reset(ph,act);const a=await ok(n);await prep();h.log(n,a,'->',await ok(n));};
  const cast=(who,types,colors)=>h.js(`((S.ts.castL??={}).${who}??=[]).push({name:'x',types:${JSON.stringify(types)},sub:[],super:[],colors:${JSON.stringify(colors||[])},mv:1});0`);
  await t('Blizzard','main1','p1',()=>h.add('Snow-Covered Forest'));
  await t('Even the Odds','main1','p1',async()=>{await h.add('Grizzly Bears','battlefield','p2');});
  await t('Grim Wanderer','main1','p1',()=>h.js(`S.ts.died=1;0`));
  await t('Lure of Prey','main1','p1',()=>cast('p2',['Creature']));
  await t('Illusory Angel','main1','p1',()=>cast('p1',['Instant']));
  await t("Talara's Battalion",'main1','p1',()=>cast('p1',['Instant'],['G']));
  await t('Twice Upon a Time','main1','p1',async()=>{await h.add('The Tenth Doctor');await h.add('The Eleventh Doctor');});
  reset();const t0=await ok('Tidal Influence');await h.add('Tidal Influence','battlefield','p2');h.log('Tidal Influence',t0,'->',await ok('Tidal Influence'));
  reset('attack','p2');const c0=await ok('Confront the Assault');const a=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.combat={attackers:{'${a}':'p1'},blockers:{}};0`);h.log('Confront',c0,'->',await ok('Confront the Assault'),'| Command of Unsummoning',await ok('Command of Unsummoning'));
  h.js(`S.combat={attackers:{},blockers:{}};0`);h.log('Command sans attaque',await ok('Command of Unsummoning'));
  for(const [n,ph] of [['Flash Foliage','block'],['Savage Beating','bcombat'],['Seedtime','main1'],['Necrologia','end'],['Reset','main1'],['Festival','upkeep']]){
    const r=[];for(const act of ['p1','p2']){reset(ph,act);r.push(await ok(n));}reset('untap','p2');h.log(n,'tour à toi',r[0],'| adverse',r[1],'| dégagement',await ok(n));}
};
