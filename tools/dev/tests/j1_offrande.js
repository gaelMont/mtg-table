// Offrande (702.48a) : Patron of the Nezumi, coût réduit de la différence (générique et couleur), lancé à vitesse d'éclair
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const pat=await h.add('Patron of the Nezumi','hand','p1');
  const rat=await h.add('Ravenous Rats','battlefield','p1');/* {1}{B} */
  const cost=(u)=>h.jsa(`const c=clone(await dbCard('Patron of the Nezumi'));S.active='p2';S.phase='combat';render();pick={mode:'check',kind:'cast',card:c,player:'p1',fromZone:'hand',way:0,xs:{0:[${JSON.stringify(u)}]}};const t=timing(c,'p1','cast');const r=costOf(pick)+' | '+(t.ok?'autorisé':'interdit');pick=null;return r;`);
  h.log('Offrande, Rat {1}{B}, tour adverse',await cost(rat));
  for(let i=0;i<5;i++)await h.add('Swamp','battlefield','p1');
  const ok=(u)=>h.js(`const l=locate('${pat}');S.active='p1';S.phase='combat';openCheck(l.e.card,'p1','cast',null,0,'${pat}');pick.way=0;pick.xs={0:['${u}']};render();const r=pick.valid?'valide':'refusée';pick=null;r`);
  h.log('validité avec le Rat',ok(rat));
  const big=await h.add('Grizzly Bears','battlefield','p1');/* {1}{G} : pas de B */
  h.log('validité avec un non Rat',ok(big));
};
