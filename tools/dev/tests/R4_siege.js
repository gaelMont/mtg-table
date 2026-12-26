// Siège : protecteur choisi parmi deux adversaires (310.11a) ; lancement gratuit seulement pendant la résolution (310.11b).
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.active='p1';S.phase='main1';S.turn=5;
    S.players.push({id:'p3',name:'Adversaire 2',life:40,zones:{hand:[],library:[],exile:[],graveyard:[]}});0`);
  const id=await h.add('Invasion of Dominaria','hand','p1');
  h.js(`const e=takeCard('${id}').e;const p=cardToBattlefield(e,'p1');window.__b=p.uid;if(p.card.etbChoose)enterWithChoices(p,compute(S).X);0`);
  h.log('choix du protecteur',h.js(`pick?.qs?.[0]?.a.map(x=>x[1]).join(' | ')||'aucun'`));
  h.js(`const d=pick.done;pick=null;d({cpl:'p3'});render();0`);
  h.log('protecteur',h.js(`S.perms.find(p=>p.uid===window.__b).protector`));
  const vaincre=()=>h.js(`pick=null;S.pending=[];S.stack=[];const p=S.perms.find(p=>p.uid===window.__b);p.counters.defense=0;render();for(let i=0;i<4&&!S.loop&&(S.stack.length||S.pending.length);i++){if(S.pending.length&&!S.stack.length){pushPending();continue;}resolveTop({});}render();0`);
  vaincre();
  h.log('processus',h.js(`S.loop?.kind||'aucun'`),'| lançable',h.js(`(S.loop?.castable||[]).length`));
  h.js(`loopEnd('fin.');render();0`);
  const x=h.js(`Z('p1','exile')[0].id`);
  h.js(`pick=null;openCheck(Z('p1','exile')[0].card,'p1','cast',null,null,'${x}',1);render();0`);
  h.log('après la résolution : en exil',h.js(`Z('p1','exile').length`),'| bouton/permission',h.js(`!!permission(Z('p1','exile')[0].card,'${x}','exile','p1')`),'| lancement valide',h.js(`!!pick&&pick.valid`));
};
