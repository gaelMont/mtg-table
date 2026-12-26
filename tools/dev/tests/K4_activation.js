// Activation réelle des capacités accordées : paiement du coût et résolution
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}S.active='p1';S.priority='p1';S.phase='main1';pick=null;render();0`);
  const att=(n,host)=>h.jsa(`addPerm(await dbCard(${JSON.stringify(n)}),'p1',{attachedTo:'${host}'});render();return 0`);
  const use=(u,mana,sel,xs)=>h.js(`(()=>{render();const x=actsOf(S.perms.find(p=>p.uid==='${u}'))[0];Object.assign(poolOf('p1'),${JSON.stringify(mana||{})});openCheck(null,null,'ability','${u}',x.i);pick.sel=${JSON.stringify(sel||{})};pick.xs=${JSON.stringify(xs||{})};render();doStack();return pick?'non activée':'activée'})()`);
  const st=(u)=>h.js(`JSON.stringify({pile:S.stack.length,engage:!!S.perms.find(p=>p.uid==='${u}')?.tapped,perms:S.perms.map(p=>p.card.name),p1:P_('p1').life,p2:P_('p2').life})`);
  const res=()=>h.js(`if(S.stack.length)resolveTop();render();0`);
  reset();let b=await h.add('Grizzly Bears','battlefield','p1');await att('Claim of Erebos',b);
  h.log('claim',use(b,{B:1,C:1},{'0':['P:p2']}),st(b));res();h.log('résolu',st(b));
  reset();b=await h.add('Grizzly Bears','battlefield','p1');await att('Blazing Torch',b);
  const tc=h.js(`S.perms.find(p=>p.card.name==='Blazing Torch').uid`);
  h.log('torch',use(b,{},{'0':['P:p2']},{'0':[tc]}),st(b));res();h.log('résolu',st(b));
  reset();await h.add('Victual Sliver','battlefield','p1');b=(await h.add('Victual Sliver','battlefield','p1'));
  h.log('victual',use(b,{C:2}),st(b));res();h.log('résolu',st(b));
  reset();b=await h.add('Grizzly Bears','battlefield','p1');await att('Splinter Twin',b);
  h.log('twin',use(b),st(b));res();h.log('résolu',st(b));
  reset();b=await h.add('Grizzly Bears','battlefield','p1');await att('Sinking Feeling',b);h.js(`S.perms.find(p=>p.uid==='${b}').tapped=true;0`);
  h.log('sinking',use(b,{C:1}),st(b));res();h.log('résolu',st(b),h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${b}').counters)`));
  reset();await h.add('Way of the Wildspeaker','battlefield','p1');b=await h.add('Jace Beleren','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${b}').counters.loyalty=5;render();0`);
  h.log('wildspeaker',h.js(`(()=>{const x=actsOf(S.perms.find(p=>p.uid==='${b}')).find(x=>x.a.loyalty===-4);openCheck(null,null,'ability','${b}',x.i);doStack();if(S.stack.length)resolveTop();render();return JSON.stringify({perms:S.perms.map(p=>p.card.name),loy:S.perms.find(p=>p.uid==='${b}').counters.loyalty})})()`));
  reset();await h.add('Phyrexian Adapter','battlefield','p1');h.js(`addPerm({name:'Incubator',types:['Artifact'],sub:['Incubator'],token:true,abilities:[],mv:0},'p1');render();0`);
  const inc=h.js(`S.perms.find(p=>p.card.name==='Incubator').uid`);
  h.log('adapter',h.js(`actsOf(S.perms.find(p=>p.uid==='${inc}')).length+' activations ; mana : '+(R.X.objs['${inc}'].abilities||[]).filter(a=>a.kind==='mana').map(a=>a.text).join(' | ')`));
  h.log('trésor',h.js(`(()=>{const i=R.X.objs['${inc}'].abilities.findIndex(a=>a.kind==='mana'&&/any color/.test(a.text));doManaAb('${inc}',i,null,{});render();return JSON.stringify({perms:S.perms.map(p=>p.card.name),pool:poolOf("p1"),choix:S.manaChoice?Object.keys(S.manaChoice):null,pick:pick?.mode||null,toast})})()`));
};
