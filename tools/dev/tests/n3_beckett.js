// Admiral Beckett Brass : vole un permanent non terrain d'un joueur blessé au combat par trois Pirates ou plus ce tour (510.2, 603.7).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.active='p1';S.phase='combat';0`);
  await h.add('Admiral Beckett Brass','battlefield','p1');
  const ps=[];for(const n of ['Brazen Buccaneers','Dire Fleet Daredevil','Captain Lannery Storm'])ps.push(await h.add(n,'battlefield','p1'));
  const bears=await h.add('Grizzly Bears','battlefield','p2');await h.add('Forest','battlefield','p2');
  const who=()=>h.js(`const X=compute(S).X;S.perms.filter(p=>p.card.name==='Grizzly Bears'||p.card.name==='Forest').map(p=>p.card.name+':'+X.objs[p.uid].controller).sort().join(' ')`);
  const hit=(u)=>h.js(`const X=compute(S).X;dealDmg(srcOfObj(X.objs['${u}']),'P:p2',1,true,X);0`);
  const end=()=>{h.js(`S.active='p1';emit({type:'step',step:'end',player:'p1'});pushPending();0`);
    for(let i=0;i<6&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){
      if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
      while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(q.key==='may'?`answer('yes')`:`answer([${JSON.stringify(bears)}])`);}}};
  hit(ps[0]);hit(ps[1]);
  h.log('deux Pirates ont blesse p2, fin de tour :');end();h.log(' ',await who(),'| pile',h.js(`S.stack.length`));
  hit(ps[2]);
  h.log('trois Pirates, fin de tour :');end();h.log(' ',await who());
};
