// Domri, Anarch of Bolas : +1 ajoute {R} ou {G} et les sorts de créature que tu lances ce tour-ci ne peuvent pas être contrés ; les autres le peuvent.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.ts={spells:{},cast:[]};0`);
  const d=await h.add('Domri, Anarch of Bolas','battlefield','p1');
  const stk=(nm)=>{const u=h.jsa(`const c=await dbCard('${nm}');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:c.name,card:c,controller:'p1',owner:'p1',src:{controller:'p1'},srcUid:null,perm:null,units:[],params:{},forced:false,thisAb:null});return uid;`);return u;};
  const ctr=(u)=>h.js(`(()=>{const r=counterObj0('${u}','graveyard','p2');return r?r:'contré'})()`);
  const a=await stk('Grizzly Bears');
  h.log('avant +1, créature',ctr(a));
  h.js(`openCheck(null,null,'ability','${d}',0);pick.sel={};render();doStack();0`);
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.key.startsWith('mn:')?'G':q.opts?[q.opts[0][0]]:'yes')})`);}
  h.log('réserve',h.js(`poolText('p1')`),'loyauté',h.js(`S.perms.find(p=>p.uid==='${d}').counters.loyalty`));
  const c=await stk('Grizzly Bears'),e=await stk('Lightning Bolt');
  h.log('après +1, créature',ctr(c));
  h.log('après +1, éclair',ctr(e));
};
