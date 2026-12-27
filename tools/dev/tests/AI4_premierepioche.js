// « sauf la première pioche de chaque étape de pioche » : une pioche remplacée (dragage) n'a pas eu lieu (614.6) ; Notion Thief ; Hullbreacher (616.1).
module.exports=async(W,h)=>{
  const reset=(ph)=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p2';S.phase='${ph}';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players)p.zones={hand:[],library:[],graveyard:[],exile:[]};render();0`);
  const lib=async()=>{for(const p of ['p1','p2'])for(let i=0;i<5;i++)await h.add('Island','library',p);};
  const hands=()=>h.js(`['p1','p2'].map(p=>p+':'+Z(p,'hand').length).join(' ')+' trésors '+S.perms.filter(x=>x.card.name==='Treasure').length`);
  const draw=n=>h.js(`drawP('p2',${n});render();0`);
  reset('draw');await lib();await h.add('Notion Thief','battlefield','p1');
  draw(1);h.log('Thief, 1re pioche de l\'étape :',hands());draw(1);h.log('Thief, 2e :',hands());
  reset('draw');await lib();await h.add('Notion Thief','battlefield','p1');await h.add('Notion Thief','battlefield','p2');
  h.js(`S.phase='main1';0`);draw(1);h.log('Deux Thief (614.5) :',hands());
  reset('draw');await lib();await h.add('Hullbreacher','battlefield','p1');await h.add('Orcish Bowmasters','battlefield','p1');
  await h.add('Golgari Grave-Troll','graveyard','p2');for(let i=0;i<6;i++)await h.add('Island','library','p2');
  const tr=h.js(`Z('p2','graveyard')[0].id`);h.js(`S._dredgeAns=['${tr}'];0`);draw(2);
  h.log('1re draguée, 2e réellement piochée la 1re :',hands(),'déclenchements',h.js(`S.pending.filter(t=>t.srcName==='Orcish Bowmasters').length`));
  draw(1);h.log('3e :',hands(),'déclenchements',h.js(`S.pending.filter(t=>t.srcName==='Orcish Bowmasters').length`));
  reset('main1');await lib();await h.add('Hullbreacher','battlefield','p1');await h.add('Notion Thief','battlefield','p1');
  h.js(`DRAWCTX={A:{},n:0};let q='';try{drawP('p2',1);}catch(e){q=e.__need;}window.__q=q;DRAWCTX=null;0`);
  h.log('choix 616.1 :',h.js(`__q.opts.map(o=>o[1]).join(' / ')`));
};
