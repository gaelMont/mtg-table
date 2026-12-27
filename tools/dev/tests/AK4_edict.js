// « Chaque joueur sacrifie » : choix en ordre APNAP sans rien retirer, puis sacrifice simultané (101.4, 603.10a) ; question reposée après une destruction (608.2c).
module.exports=async(W,h)=>{
  const reset=(act)=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.effects=[];S.active='${act}';S.phase='main1';if(!S.players.some(p=>p.id==='p3'))S.players.push({...clone(S.players[1]),id:'p3',name:'Troisième'});0`);
  const answer=()=>{for(let i=0;i<8&&h.js(`!!pick`);i++){h.log(' question',h.js(`pick.qs[pick.i].q.split(' choisit')[0]+' ['+pick.qs[pick.i].opts.map(o=>o[1]).join()+']'`),'| sur le champ',h.js(`S.perms.length`));h.js(`const Q=pick.qs[pick.i];answer(Q.opts.slice(0,Q.pickN).map(o=>o[0]));0`);}};
  const spell=(name,acts)=>h.js(`S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'${name}',text:'',controller:'p1',srcUid:null,src:{uid:'x',name:'${name}',controller:'p1',colors:[],types:[],sub:[],super:[],kws:[]},units:[{actions:${JSON.stringify(acts)},targets:[],targets2:[],parts:[]}],params:{}});resolveTop();0`);
  const board=()=>h.js(`S.perms.map(p=>p.owner+':'+p.card.name).join(', ')`);
  const fill=async()=>{await h.add('Blood Artist','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');await h.add('Craw Wurm','battlefield','p2');await h.add('Air Elemental','battlefield','p3');await h.add('Savannah Lions','battlefield','p3');};
  const edict=[{do:'sacrifice',who:'all',n:1,filter:{types:['Creature']}}];
  reset('p2');await fill();spell('Édit',edict);answer();
  h.log('reste',board());h.log('Blood Artist',h.js(`S.pending.filter(t=>t.srcName==='Blood Artist').length+(S.stack.filter(t=>/Blood Artist/.test(t.name)).length)`));
  reset('p2');await fill();spell('Édit par joueur',[{do:'forEachPlayer',who:'all',then:[{do:'sacrifice',who:'iterPlayer',n:1,filter:{types:['Creature']}}]}]);answer();
  h.log('reste',board());h.log('Blood Artist',h.js(`S.pending.filter(t=>t.srcName==='Blood Artist').length+(S.stack.filter(t=>/Blood Artist/.test(t.name)).length)`));
  reset('p1');await h.add('Craw Wurm','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');await h.add('Hill Giant','battlefield','p2');
  spell('Destruction puis édit',[{do:'destroy',to:'affected',affects:{all:1,types:['Creature'],pMax:2}},{do:'sacrifice',who:'opps',n:1,filter:{types:['Creature']}}]);answer();
  h.log('reste',board());
};
