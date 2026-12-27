// Evolving Door : couleurs du sacrifié + 1, exil, mélange, lancement payé pendant la résolution (608.2g)
module.exports=async(W,h)=>{
  for(const sac of ['Grizzly Bears','Memnite']){
    h.js(`pick=null;S.loop=null;S.perms=[];S.stack=[];for(const z in S.players[0].zones)S.players[0].zones[z]=[];S.active='p1';S.step='main1';0`);
    const d=await h.add('Evolving Door','battlefield','p1');const c=await h.add(sac,'battlefield','p1');
    for(const n of ['Memnite','Grizzly Bears','Watchwolf','Forest'])await h.add(n,'library','p1');
    await h.jsa(`const c=await dbCard('Evolving Door');const A=c.activations[0];const X=compute(S).X;const o={...X.objs['${c}']};removePerm('${c}','gy',X,{sac:1});S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,controller:'p1',srcUid:'${d}',src:srcOfCard(c,'p1'),units:[{...unitOf(A,''),targets:[],targets2:[]}],params:{_cost:{sacObjs:[o]}}});resolveTop();return 0;`);
    const qs=JSON.parse(h.js(`JSON.stringify(pick&&pick.mode==='choice'?pick.qs:[])`));
    h.log(sac,'choix :',qs.map(q=>(q.opts||[]).map(o=>o[1]).join(',')).join(';'));
    if(qs.length){const A={};for(const q of qs)A[q.key]=[q.opts[0][0]];h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}
    h.log(' exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'lancement',h.js(`S.loop?S.loop.kind+' gratuit='+S.loop.castFree:'non'`));
    h.log(' permission',h.js(`(()=>{const e=Z('p1','exile')[0];if(!e)return 'aucune';R={...R,X:compute(S).X};const p=permission(e.card,e.id,'exile','p1');return p?'free='+!!p.free:'aucune'})()`));
  }
};
const base=module.exports;
module.exports=async(W,h)=>{await base(W,h);
  // lancement réel : la carte exilée va sur la pile en payant {G}{W}
  h.js(`pick=null;S.loop=null;S.perms=[];S.stack=[];for(const z in S.players[0].zones)S.players[0].zones[z]=[];0`);
  const w=await h.add('Watchwolf','exile','p1');await h.add('Forest','battlefield','p1');await h.add('Plains','battlefield','p1');
  await h.jsa(`S.loop={kind:'counterPlay',stage:'cast',pid:'p1',castable:['${w}'],castFree:false,onceCast:true,sel:[],msg:''};R={...R,X:compute(S).X};openCheck(locate('${w}').e.card,'p1','cast',null,null,'${w}');return 0;`);
  h.js(`doStack();0`);h.log('pile',h.js(`S.stack.map(x=>x.name).join()`),'exil',h.js(`Z('p1','exile').length`),'terrains engagés',h.js(`S.perms.filter(p=>p.tapped).length`));
};
