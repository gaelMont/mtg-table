// « Chaque joueur perd … » simultané (120.3, 608.2f) ; tous à 0 en même temps : partie nulle (104.4a).
module.exports=async(W,h)=>{
  const solve=()=>{for(let g=0;g<20&&h.js(`!!pick`);g++){const q=h.js(`pick.qs&&pick.qs[pick.i]`);if(!q)break;h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const run=async(lives,then)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.result=null;S.players.forEach((p,i)=>{p.lost=false;p.life=${JSON.stringify(lives)}[i]??20});0`);
    // état vu à chaque événement de perte : les totaux doivent déjà être tous à jour
    h.js(`window.__seen=[];if(!window.__em){window.__em=emit;emit=(e,X)=>{if(e.type==='loseLife')window.__seen.push(S.players.map(p=>p.life).join('/'));return window.__em(e,X);};}0`);
    h.js(`S.stack.push({uid:'sx',kind:'trigger',name:'Test',text:'',card:null,controller:'p1',src:{controller:'p1',colors:[],types:[]},srcUid:null,params:{},units:[{actions:${JSON.stringify(then)},targets:[],parts:[]}]});resolveTop();render();0`);solve();h.js(`render();0`);
    h.log(lives.join('/'),'→',h.js(`S.players.map(p=>p.life+(p.lost?'†':'')).join(' ')`),'| résultat',h.js(`S.result||'en cours'`),'| vus',h.js(`window.__seen.join(' ')`));
  };
  const half=[{do:'forEachPlayer',who:'all',then:[{do:'loseLife',who:'iterPlayer',n:{half:{lifeOf:'iter'},up:1}}]}];
  h.log('joueurs',h.js(`S.players.length`));
  const n=h.js(`S.players.length`);
  await run(Array(n).fill(20),half);
  await run(Array(n).fill(1),half);
  await run(Array(n).fill(3),[{do:'loseLife',who:'all',n:5}]);
  await run([9,...Array(n-1).fill(3)],[{do:'loseLife',who:'all',n:5}]);
};
