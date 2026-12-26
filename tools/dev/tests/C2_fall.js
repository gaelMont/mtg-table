// Fall from Favor : la créature enchantée reste engagée à son dégagement, sauf si son contrôleur est le monarque
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.turn=3;S.monarch=null;0`);
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard('Fall from Favor'));addPerm(c,'p1',{attachedTo:'${bear}'});return 0`);
  const go=(mo)=>h.js(`S.monarch=${mo};S.active='p2';S.pending=[];S.stack=[];render();const p=S.perms.find(p=>p.uid==='${bear}');p.tapped=true;enterStep('untap');S.perms.find(p=>p.uid==='${bear}').tapped`);
  h.log('monarque p1, engagée :',go(`'p1'`));
  h.log('aucun monarque, engagée :',go(`null`));
  h.log('monarque p2, engagée :',go(`'p2'`));
};
