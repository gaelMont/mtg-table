// Vraska Joins Up : un marqueur contact mortel sur chacune de tes créatures ; pioche quand une créature légendaire blesse un joueur au combat.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.blessing=false;for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;});0`);
  const a=await h.add('Grizzly Bears'),b=await h.add('Isamaru, Hound of Konda'),c=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Grizzly Bears','library');await h.add('Grizzly Bears','library');
  const e=await h.add('Vraska Joins Up','hand');
  h.js(`(()=>{const l=locate('${e}');const card=l.e.card;Z('p1','hand').length=0;const p=addPerm(card,'p1');emit({type:'etb',uid:p.uid,obj:compute(S).X.objs[p.uid]},compute(S).X);pushPending();resolveTop();render();})();0`);
  const kw=u=>h.js(`(hasKw(R.X.objs['${u}'],'Deathtouch'))+' '+JSON.stringify(S.perms.find(p=>p.uid==='${u}').counters)`);
  h.log('ours :',kw(a),'; Isamaru :',kw(b),'; adverse :',kw(c));
  h.js(`dealDmg(R.X.objs['${a}'],'P:p2',2,true,R.X);pushPending();0`);
  h.log('non légendaire, pile :',h.js(`S.stack.length`));
  h.js(`dealDmg(R.X.objs['${b}'],'P:p2',2,true,R.X);pushPending();resolveTop();render();0`);
  h.log('légendaire, main :',h.js(`Z('p1','hand').length`));
};
