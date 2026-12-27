// Ward of Bones : les adversaires qui contrôlent plus de permanents d'un type ne peuvent ni lancer ce type ni jouer de terrain (101.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p2';S.phase='main1';S.turn=3;S.combat=null;S.landsPlayed=0;0`);
  await h.add('Ward of Bones','battlefield','p1');
  const see=(n,p,mode)=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});R.X=compute(S).X;pick={mode:'check',kind:'${mode}',card:c,player:'${p}',fromZone:'hand',sel:{}};const r=timing(c,'${p}','${mode}');pick=null;return r.L.some(l=>/Ward of Bones/.test(l[1]))?'interdit':'permis'`);
  h.log('égalité (0 créature) :',await see('Grizzly Bears','p2','cast'));
  await h.add('Grizzly Bears','battlefield','p2');
  h.log('p2 a plus de créatures :',await see('Grizzly Bears','p2','cast'));
  h.log('p1 (contrôleur) :',await see('Grizzly Bears','p1','cast'));
  h.log('artefact-créature, p2 :',await see('Ornithopter','p2','cast'));
  h.log('enchantement, p2 :',await see('Glorious Anthem','p2','cast'));
  h.log('terrain à égalité :',await see('Forest','p2','land'));
  await h.add('Forest','battlefield','p2');
  h.log('terrain, p2 en a plus :',await see('Forest','p2','land'));
};
