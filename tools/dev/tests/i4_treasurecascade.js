// Rain of Riches : le premier sort du tour lancé avec du mana de Trésor a cascade (702.85a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;0`);
  await h.add('Rain of Riches','battlefield','p1');
  const g=(tr)=>h.jsa(`const c=clone(await dbCard('Grizzly Bears'));return spellGrants(c,'p1','hand',${tr}).map(x=>x.kw).join(',')||'aucun'`);
  h.log('sans mana de Trésor :',await g(false));
  h.log('avec mana de Trésor :',await g(true));
  h.js(`(S.ts.castL??={}).p1=[{treasure:true,name:'X',types:[],sub:[],super:[],colors:[],mv:1}];0`);
  h.log('deuxième sort avec Trésor :',await g(true));
};
