// Offrande (702.48a) : les cinq autres cartes à offrande, type sacrifié, coût réduit de la différence, vitesse d'éclair
module.exports=async(W,h)=>{
  const cases=[['Patron of the Akki','Mogg Fanatic','Grizzly Bears','Mountain'],['Patron of the Kitsune','Kitsune Healer','Grizzly Bears','Plains'],['Patron of the Moon','Moonfolk Puzzlemaker','Grizzly Bears','Island'],['Patron of the Orochi','Orochi Sustainer','Grizzly Bears','Forest'],['Blast-Furnace Hellkite','Sol Ring','Grizzly Bears','Mountain']];
  for(const [pn,sn,bad,land] of cases){
    h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
    const pat=await h.add(pn,'hand','p1');
    const s=await h.add(sn,'battlefield','p1');
    const b=await h.add(bad,'battlefield','p1');
    const cost=await h.jsa(`const c=clone(await dbCard('${pn}'));S.active='p2';S.phase='combat';render();pick={mode:'check',kind:'cast',card:c,player:'p1',fromZone:'hand',way:0,xs:{0:[${JSON.stringify(s)}]}};const t=timing(c,'p1','cast');const r=costOf(pick)+' | '+(t.ok?'autorisé':'interdit');pick=null;return r;`);
    h.log(pn,'avec',sn,cost);
    for(let i=0;i<9;i++)await h.add(land,'battlefield','p1');
    const ok=(u)=>h.js(`const l=locate('${pat}');S.active='p1';S.phase='combat';openCheck(l.e.card,'p1','cast',null,0,'${pat}');pick.way=0;pick.xs={0:['${u}']};render();const r=pick.valid?'valide':'refusée';pick=null;r`);
    h.log('  sacrifice du bon type',await ok(s),'| mauvais type',await ok(b));
  }
};
