// Sarkhan the Masterless : quand une créature attaque, chaque Dragon qu'on contrôle lui inflige 1 blessure ; +1 anime les planeswalkers ; -3 jeton Dragon.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  await h.jsa(`const c=await dbCard('Sarkhan the Masterless');addPerm(clone(c),'p1',{enteredTurn:S.turn});return 1`);
  await h.add('Shivan Dragon','battlefield','p1');
  await h.add('Shivan Dragon','battlefield','p1');
  await h.add('Serra Angel','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Llanowar Elves','battlefield','p2');
  const run=()=>{let g=0;while((h.js(`S.stack.length`)||h.js(`S.pending.length`))&&g++<8){h.js(`pushPending();resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6)h.js(`answer('yes')`);}};
  const dm=u=>h.js(`(S.perms.find(p=>p.uid==='${u}')||{damage:'mort'}).damage`);
  h.js(`S.active='p2';emit({type:'attacks',uid:'${a}',defender:'p1'},compute(S).X);pushPending();0`);run();
  h.log('Ours attaquant p1 : blessures',await dm(a));
  h.js(`emit({type:'attacks',uid:'${b}',defender:'p2'},compute(S).X);pushPending();0`);run();
  h.log('Elfe attaquant p2 (pas nous) : blessures',await dm(b));
};
