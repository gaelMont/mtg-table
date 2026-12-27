// Technomancer (valeur de mana totale 6 ou moins) et Winter (quatre types de carte ou rien, marqueur de finalité 122.1h).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players)p.zones={hand:[],library:[],graveyard:[],exile:[]};render();0`);
  const gy=()=>h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(', ')`);
  const field=()=>h.js(`S.perms.map(p=>p.card.name+(p.counters.finality?' [finalité]':'')).join(', ')`);
  const run=(name,i)=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name===${JSON.stringify(name)});const ab=p.card.abilities[${i}];S.stack.push({uid:'s1',kind:'trigger',name:${JSON.stringify(name)},controller:'p1',srcUid:p.uid,src:srcNow({srcUid:p.uid,src:{}},R.X),units:[{targets:[],tfilter:null,actions:ab.do,ab}],ev:{},params:{},card:p.card});resolveTop();render();})()`);
  const ans=(names)=>h.js(`const k=pick.qs[pick.i].key;answer(${JSON.stringify(names)}.map(n=>pick.qs[pick.i].opts.find(o=>o[1]===n)[0]));(pick&&pick.qs[pick.i].key===k?'refusé':'accepté')`);
  const push=(name,i)=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name===${JSON.stringify(name)});const ab=p.card.abilities[${i}];S.pending.push({uid:'t1',srcUid:p.uid,srcName:p.card.name,controller:'p1',ab,ev:{},src:srcOfObj(R.X.objs[p.uid]),sel:[]});render();pushPending();resolveTop();render();})()`);
  reset();await h.add('Technomancer','battlefield','p1');
  for(const n of ['Solemn Simulacrum','Steel Hellkite','Ornithopter','Wurmcoil Engine'])await h.add(n,'graveyard','p1');
  push('Technomancer',0);
  h.log('MV 4+6 :',ans(['Solemn Simulacrum','Wurmcoil Engine']));h.log('MV 4+0 :',ans(['Solemn Simulacrum','Ornithopter']));
  h.log('champ',field(),'| cimetière',gy());
  reset();await h.add('Winter, Cynical Opportunist','battlefield','p1');
  for(const n of ['Grizzly Bears','Lightning Bolt','Sol Ring','Island','Divination'])await h.add(n,'graveyard','p1');
  push('Winter, Cynical Opportunist',2);
  h.log('3 types :',ans(['Grizzly Bears','Lightning Bolt','Divination']));h.log('4 types :',ans(['Grizzly Bears','Lightning Bolt','Sol Ring','Island']));
  h.log('2e choix :',ans(['Grizzly Bears']));h.log('champ',field(),'| cimetière',gy());
  h.js(`(()=>{const u=S.perms.find(x=>x.card.name==='Grizzly Bears').uid;removePerm(u,'gy',compute(S).X);render();})()`);
  h.log('mort : cimetière',gy(),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name).sort().join(', ')`));
};
