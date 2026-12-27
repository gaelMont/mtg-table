// « mana of any type » paie {C} avec du mana coloré ; « any color » ne le permet pas (609.4b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Mountain','battlefield','p1');
  const id=await h.add('Grizzly Bears','exile','p1');
  const pay=v=>h.js(`locate('${id}').e.anyMana=${v};pick={player:'p1',from:'${id}',kind:'cast'};const r=payable('p1','{C}',0,compute(S).X).ok;pick=null;r`);
  h.log('{C} avec une Montagne : sans permission',pay(0),'; any color',pay(1),'; any type',pay(`'type'`));
  for(const n of ['Gonti, Lord of Luxury','Mnemonic Betrayal','Light Up the Stage','King Narfi\'s Betrayal'])
    h.log(n,await h.jsa(`const t=JSON.stringify(await dbCard(${JSON.stringify(n)}));return (t.match(/"anyMana":[^,}]+/)||['aucune permission'])[0];`));
};
