// Standard Bearer et Coalition Flag : un adversaire doit cibler un Porte-drapeau s'il le peut (601.2c).
module.exports=async(W,h)=>{
  for(const nom of ['Standard Bearer','Coalition Flag']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
    const other=await h.add('Grizzly Bears','battlefield','p1');let guard;
    if(nom==='Coalition Flag'){guard=await h.add('Memnite','battlefield','p1');await h.jsa(`addPerm(clone(await dbCard('Coalition Flag')),'p1',{enteredTurn:0,attachedTo:'${guard}'});render();return 0;`);}
    else guard=await h.add(nom,'battlefield','p1');
    const bolt=await h.add('Lightning Bolt','hand','p2');
    const t=sel=>h.js(`(()=>{pick=null;openCheck(locate('${bolt}').e.card,'p2','cast',null,null,'${bolt}');pick.sel={0:['${sel}']};const w=mustTargetWhy(pick,pickUnits(pick),compute(S).X);pick=null;return w?'refusé':'permis';})()`);
    h.log(nom,': autre cible',t(other),'| le Porte-drapeau',t(guard));
  }
};
