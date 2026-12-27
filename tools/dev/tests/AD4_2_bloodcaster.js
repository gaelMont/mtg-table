// Marshland Bloodcaster : PV au lieu du coût, jamais cumulé avec un autre coût alternatif (118.9a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];0`);
  const bc=await h.add('Marshland Bloodcaster');
  h.js(`R.X=compute(S).X;openCheck(null,null,'ability','${bc}',0);pick.qs=[];S.perms.find(p=>p.uid==='${bc}').enteredTurn=0;0`);
  h.js(`S.players[0].pool={B:1,C:1};render();doStack();let g=0;while(S.stack.length&&g++<9)resolveTop();0`);
  const id=await h.add('Grizzly Bears','exile','p1');
  const see=(rule)=>h.js(`(()=>{S.emblems=S.emblems.filter(e=>e.name!=='P');S.emblems.push({name:'P',controller:'p1',duration:'eot',triggers:[],reps:[],cards:['${id}'],statics:[{rule:Object.assign({type:'mayPlay',zone:'exile',remembered:1},${JSON.stringify(rule)})}]});R.X=compute(S).X;const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');const W_=waysFor(pick);const alt=W_.filter(x=>x.w.alt).length;pick.way=-1;const a=costOf(pick);let b='-';if(alt){pick.way=-10;pick.wayObj=W_.find(x=>x.w.alt).w;b=costOf(pick)||'0';}pick=null;return 'PV offerts '+alt+' | coût permission '+(a||'0')+' | coût avec PV '+b})()`);
  h.log('permission simple :',see({}));
  h.log('permission à {1} :',see({cost:'{1}'}));
  h.log('permission gratuite :',see({free:1}));
  h.log('permission en PV :',see({lifeMv:1}));
  h.log('permission + taxe {8} :',see({taxUnlessTgt:{n:8,filter:{types:['Creature']}}}));
};
