// Dark Dabbling : régénération de la cible, pioche, puis maîtrise des sorts pour chaque autre créature.
module.exports=async(W,h)=>{
  for(const n of [1,2]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const z of ['graveyard','hand'])Z('p1',z).length=0;0`);
    const a=await h.add('Grizzly Bears'),b=await h.add('Colossal Dreadmaw'),o=await h.add('Grizzly Bears','battlefield','p2');
    for(const s of ['Shock','Divination'].slice(0,n))await h.add(s,'graveyard','p1');
    await h.add('Shock','library','p1');
    const c=await h.add('Dark Dabbling','hand','p1');
    h.js(`const c=Z('p1','hand').find(e=>e.id==='${c}').card;openCheck(c,'p1','cast',null,null,'${c}');pick.sel={'0':['${a}']};render();doStack();resolveTop();0`);
    h.log('cimetière',n,'boucliers',h.js(`['${a}','${b}','${o}'].map(u=>S.perms.find(p=>p.uid===u).regen||0).join(',')`),'main',h.js(`Z('p1','hand').length`));
  }
};
