// Fin de partie à 3-4 joueurs : élimination (800.4a), dernier en jeu (104.2a), nulle (104.4a), plus rien ensuite (104.1).
const fs=require('fs');const path=require('path');
module.exports=async(W,h)=>{
  h.js(fs.readFileSync(path.resolve(__dirname,'../../../www/game.js'),'utf8'));
  const setup=(n)=>h.js(`S=fresh();S.players=[1,2,3,4].slice(0,${n}).map(i=>({id:'p'+i,name:'J'+i,life:20,zones:{hand:[],library:freshLib(),graveyard:[],exile:[],command:[]}}));G.on=true;G.view='table';G.prio=G.focus=S.active='p1';G.passes=0;S.phase='main1';render();0`);
  const st=()=>h.js(`'sortis='+S.players.filter(p=>p.out).map(p=>p.id).join()+' résultat='+(S.result||'-')`);
  setup(3);await h.add('Grizzly Bears','battlefield','p2');
  h.js("loseGame('p2','effet (104.3e)');render();0");h.log('perte par effet :',st(),'permanents='+h.js('S.perms.length'));
  h.js("P_('p1').life=0;render();0");h.log('puis p1 à 0 PV :',st());
  h.js("nextStep(false);0");h.log('étape après la fin :',h.js("S.phase+' | '+toast"));
  h.log('bouton passer désactivé :',W.document.querySelector('#game [data-g="pass"]').disabled);
  setup(4);h.js("S.players.forEach(p=>p.life=0);render();0");h.log('4 à 0 PV :',st());
  setup(4);h.js("P_('p1').life=0;render();0");h.log('actif éliminé :',st(),'priorité='+h.js('G.prio'));
  for(let i=0;i<3;i++){W.document.querySelector('#game [data-g="pass"]').click();}h.log('après trois passes :',h.js("S.phase+' priorité='+G.prio"));
};
