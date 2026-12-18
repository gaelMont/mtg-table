// Limites « une fois par tour » ajoutées aux fiches : déclencheur (A-Forge Boss, turnLimit) et activation (A-Sepulcher Ghoul, limit)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const fb=await h.add('A-Forge Boss','battlefield','p1');
  const vic=await h.add('Grizzly Bears','battlefield','p1');
  const vie=()=>h.js(`P_('p2').life`);
  h.log('vie p2 avant',await vie());
  for(let i=1;i<=2;i++){
    h.js(`emit({type:'sacrificed',uid:'${vic}',obj:X0(),player:'p1'},compute(S).X);pushPending();0`.replace('X0()',`compute(S).X.objs['${vic}']||{}`));
    let n=0;while(h.js(`S.stack.length`)&&n++<4)h.js(`resolveTop()`);
    h.log('après sacrifice',i,':',await vie());
  }
  h.js(`S.perms=[];S.stack=[];0`);
  const gh=await h.add('A-Sepulcher Ghoul','battlefield','p1');
  const chk=()=>h.jsa(`const c=await dbCard('A-Sepulcher Ghoul');const a=c.activations[0];const L=[];return actRestr(a,'${gh}','p1',L)+' limite '+a.limit`);
  h.log('activation 1 permise :',await chk());
  await h.jsa(`const c=await dbCard('A-Sepulcher Ghoul');const sp=S.perms.find(x=>x.uid==='${gh}');sp.actUse={};sp.actUse[c.activations[0].label]={turn:S.turn,n:1};return 0`);
  h.log('après une activation :',await chk());
};
