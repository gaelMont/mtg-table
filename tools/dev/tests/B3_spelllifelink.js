// Firesong and Sunspeaker : lien de vie des sorts rouges (702.15) et « un sort blanc vous fait gagner des PV »
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.players.forEach(p=>p.life=20);S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const fs_=await h.add('Firesong and Sunspeaker','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');
  const life=()=>h.js(`S.players.map(p=>p.life).join('/')`);
  const cast=async(n,tg)=>{await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},fromZone:'hand',fromHand:true});resolveTop();return 0`);
    const k=h.js(`let k=0,g=0;while((S.pending.length||S.stack.length)&&g++<12){if(S.pending.length){pushPending();continue;}const t=S.stack[S.stack.length-1];if(t.srcUid==='${fs_}'){k++;for(const u of t.units||[])u.targets=['P:p2'];t.targets=['P:p2'];}resolveTop();if(pick){pick=null;break;}}k`);
    h.log(n,': déclenchements',k,', PV p1/p2',life());};
  await cast('Lightning Strike',['P:p2']);
  await cast("Chaplain's Blessing",[]);
  await cast('Lightning Helix',['P:p2']);
  const pm=await h.add("Ajani's Pridemate",'battlefield','p1');
  await cast('Pyroclasm',[]);
  h.log('Pyroclasm : un seul gain de PV, marqueurs sur Pridemate',h.js(`S.perms.find(p=>p.uid==='${pm}')?.counters['+1/+1']||0`));
};
