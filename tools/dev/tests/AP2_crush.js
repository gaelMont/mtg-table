// Crush of Tentacles : tout permanent non-terrain retourne en main ; la Pieuvre 8/8 seulement si déferlement payé (702.117a).
const CAST=way=>`const c=clone(await dbCard('Crush of Tentacles'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,srcUid:null,src:{controller:'p1',colors:c.colors,types:c.types,name:c.name,uid:null,kws:[]},way:${way},units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false});return 1`;
module.exports=async(W,h)=>{
  for(const [nom,way] of [['normal','undefined'],['déferlement',"'surge'"]]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.active='p1';S.phase='main1';S.turn=3;0`);
    await h.add('Grizzly Bears','battlefield','p1');await h.add('Sol Ring','battlefield','p2');await h.add('Forest','battlefield','p2');
    await h.jsa(CAST(way));await h.jsa(`resolveTop();await new Promise(r=>setTimeout(r,200));return 1`);
    h.log(nom,'| champ de bataille',h.js(`S.perms.map(p=>p.card.name+' ('+p.controller+')').sort().join(', ')`),'| mains',h.js(`S.players.slice(0,2).map(p=>Z(p.id,'hand').map(e=>e.card.name).join()).join(' / ')`));
  }
};
