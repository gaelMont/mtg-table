// Largepox : sacrifices choisis successivement, un permanent n'est proposé qu'une fois, autant que possible (609.3), tous en même temps (101.4).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players){p.life=40;for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  const bf=(p)=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name).join('+')||'-'`);
  const cast=()=>h.jsa(`const c=clone(await dbCard('Largepox'));S.stack.push({uid:'sx',kind:'spell',name:c.name,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:['B'],types:c.types},units:[{...unitOf(c.spell,''),targets:[]}],params:{}});resolveTop();return 1;`);
  const drive=()=>{let n=0;while(n++<20&&h.js(`!!(pick&&pick.qs)`)){const o=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i].opts||null)`));const q=h.js(`pick.qs[pick.i].q`);if(/sacrifier/.test(q))h.log(' ',q.replace(/ \(701.*/,''),':',o.map(x=>x[1]).join(', '));h.js(o?`answer(['${o[0][0]}'])`:`answer(pick.qs[pick.i].a[0][0])`);}};
  // artefact-créature + autre artefact : choisi comme artefact, il n'est plus proposé comme créature
  reset();for(const n of ['Ornithopter','Sol Ring','Grizzly Bears','Hill Giant','Forest'])await h.add(n,'battlefield','p1');
  await cast();drive();h.log('p1 reste',bf('p1'));
  // Ornithopter seul créature : il doit compter comme créature, l'Anneau comme artefact
  reset();for(const n of ['Ornithopter','Sol Ring'])await h.add(n,'battlefield','p2');
  await cast();drive();h.log('p2 reste',bf('p2'));
};
