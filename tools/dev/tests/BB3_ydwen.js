// Ydwen Efreet : pile perdue, retirée du combat, l'attaquant qu'elle seule bloquait redevient non bloqué ; face : rien.
module.exports=async(W,h)=>{
  for(const [coin,autre] of [[0.9,0],[0.9,1],[0.1,0]]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.combat=null;pick=null;S.active='p1';S.phase='block';Math.random=()=>${coin}`);
    const a=await h.add('Grizzly Bears'),y=await h.add('Ydwen Efreet','battlefield','p2'),o=await h.add('Grizzly Bears','battlefield','p2');
    h.js(`S.combat={attackers:{'${a}':'p2'},blockers:{'${y}':'${a}'${autre?`,'${o}':'${a}'`:''}},blocked:{'${a}':true},assign:{}};emit({type:'blocks',uid:'${y}',attacker:'${a}'},compute(S).X);pushPending();const t=S.stack[S.stack.length-1];resolveTop({['fc:0']:'heads'});let g=0;while(pick&&pick.qs&&g++<3)answer([pick.qs[pick.i].a?'heads':pick.qs[pick.i].opts[0][0]]);render()`);
    h.log(coin>0.5?'tirage 1':'tirage 2',autre?'(avec un autre bloqueur)':'','Efreet bloque',h.js(`'${y}' in S.combat.blockers`),'| attaquant bloqué',h.js(`!!S.combat.blocked['${a}']`),'| ne peut pas bloquer',h.js(`JSON.stringify((compute(S).X.objs['${y}'].abilities||[]).filter(a=>a.rule).map(a=>a.rule.type))`));

  }
};
