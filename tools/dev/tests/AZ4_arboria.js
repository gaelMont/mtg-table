// Arboria : c'est le joueur qui met le permanent qui compte, pas forcément son contrôleur (508.1c) ; Archelos dégagé : pas de paiement proposé (616.1).
module.exports=async(W,h)=>{
  await h.add('Grizzly Bears','battlefield','p1');
  const run=(ctl,text)=>h.js(`S.active='p2';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};RESBY='${ctl}';RESTXT=${JSON.stringify(text)};const p=addPerm(clone(S.perms[0].card),'p3',{});emit({type:'etb',uid:p.uid});RESBY=null;RESTXT='';const r=!!S.ts.acted?.p2;r`);
  h.log('p2 renvoie sous le contrôle de p3',run('p2',"Return target creature card from a graveyard to the battlefield under its owner's control."));
  h.log('le contrôleur cherche et met lui-même',run('p2','Its controller may search their library for a card and put it onto the battlefield.'));
  await h.add('Archelos, Lagoon Mystic','battlefield','p1');await h.add('Steam Vents','battlefield','p1');
  h.js(`P_('p1').life=20;const p=S.perms.at(-1);etbPayUntap(p,p.card,()=>0);0`);
  h.log('question',h.js(`!!pick`),'| PV',h.js(`P_('p1').life`),'| dégagé',h.js(`!S.perms.at(-1).tapped`));
};
