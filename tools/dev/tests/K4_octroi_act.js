// Capacités activées accordées : Claim of Erebos, Mnemonic Sliver, Blazing Torch, Way of the Wildspeaker, Phyrexian Adapter, niveaux
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}S.active='p1';S.priority='p1';S.phase='main1';pick=null;render();0`);
  const att=async(n,host)=>h.jsa(`addPerm(await dbCard(${JSON.stringify(n)}),'p1',{attachedTo:'${host}'});render();return 0`);
  const labels=(u)=>h.js(`render();actsOf(S.perms.find(p=>p.uid==='${u}')).map(x=>x.a.label.slice(0,50)).join(' / ')`);
  // active la capacité accordée, répond aux choix, paie et résout
  const use=(u,mana)=>h.js(`(()=>{render();const p=S.perms.find(p=>p.uid==='${u}');const x=actsOf(p)[0];Object.assign(poolOf('p1'),${JSON.stringify(mana||{})});openCheck(null,null,'ability','${u}',x.i);let n=0;while(pick&&pick.qs&&pick.qs[pick.i]&&n++<9){const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):[q.opts[0][0]]);}return pick?'choix ouvert':'ok'})()`);
  const info=()=>h.js(`JSON.stringify({pile:S.stack.map(s=>s.name),p2:P_('p2').life,p1:P_('p1').life})`);
  reset();let b=await h.add('Grizzly Bears','battlefield','p1');await att('Claim of Erebos',b);
  h.log('claim',labels(b));
  h.log(h.js(`(()=>{const x=actsOf(S.perms.find(p=>p.uid==='${b}'))[0].a;return x.mana+' tap='+x.tap+' cible='+JSON.stringify(x.target)+' '+x.actions[0].do+' '+x.actions[0].n})()`));
  reset();await h.add('Mnemonic Sliver','battlefield','p1');b=await h.add('Mnemonic Sliver','battlefield','p1');
  h.log('mnemonic',labels(b));
  reset();b=await h.add('Grizzly Bears','battlefield','p1');await att('Blazing Torch',b);await h.add('Blazing Torch','battlefield','p1');
  h.log('torch',labels(b));
  h.log('torche sacrifiable',h.js(`(()=>{const x=actsOf(S.perms.find(p=>p.uid==='${b}'))[0];const pk={player:'p1',srcUid:'${b}',act:x.a,kind:'act',xs:{}};return xCheck(x.a.extra[0],0,pk,R.X).opts.length})()`));
  for(const [n,l] of [['Way of the Wildspeaker','Jace Beleren']]){reset();const pw=await h.add(l,'battlefield','p1');await h.add(n,'battlefield','p1');h.log('pw',labels(pw));}
  reset();
  for(const [n,lv] of [['Kazandu Tuskcaller',0],['Kazandu Tuskcaller',2],['Kazandu Tuskcaller',6],['Echo Mage',0],['Echo Mage',2],['Echo Mage',4]]){reset();const u=await h.add(n,'battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${u}').counters.level=${lv};0`);h.log(n,lv,'capacités',h.js(`render();actsOf(S.perms.find(p=>p.uid==='${u}')).length`));}
};
