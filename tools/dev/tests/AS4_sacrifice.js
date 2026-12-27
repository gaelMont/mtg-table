// Un coût de sacrifice est payé ou la capacité / le sort ne va pas sur la pile (601.2h, 118.3).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const seer=await h.add('Viscera Seer','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const st=()=>h.js(`'pile '+S.stack.length+' | '+S.perms.map(p=>p.card.name).join(', ')`);
  const act=(sel,force)=>h.js(`toast='';pick=null;openCheck(null,null,'ability','${seer}',0);${sel?`pick.xs={0:['${sel}']};`:''}render();${force?'pick.valid=false;':''}doStack();0`);
  act();h.log('deux choix, aucun désigné :',st());
  h.log('bouton désactivé :',h.js(`!!document.querySelector('[data-act="dostack"][disabled]')`));
  act(null,true);h.log('même en forçant :',st());
  act(bear);h.log('désigné :',st());
  h.js(`S.stack=[];0`);
  act();h.log('une seule possibilité, prise d\'office :',st());
  h.js(`S.stack=[];S.perms=[];0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');await h.add('Memnite','battlefield','p1');
  const id=await h.add('Altar\'s Reap','hand','p1');
  h.js(`['Swamp','Swamp'].forEach(n=>addPerm(dbCard(n),'p1',{enteredTurn:0}));0`);
  const cast=()=>h.js(`toast='';pick=null;openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');render();doStack();0`);
  h.log('sort avec sacrifice en coût additionnel, sans choix :',(cast(),'pile'),h.js(`S.stack.length`));
};
