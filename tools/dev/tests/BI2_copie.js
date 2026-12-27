// Vesuvan Drifter : révèle le dessus, devient une copie (avec le vol) jusqu'à la fin du tour ; rien sinon.
module.exports=async(W,h)=>{
  for(const n of ['Forest','Craw Wurm']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];Z('p1','library').length=0;0`);
    const u=await h.add('Vesuvan Drifter','battlefield','p1');await h.add(n,'library','p1');
    await h.jsa(`const c=clone(await dbCard('Vesuvan Drifter'));const ab=c.abilities.at(-1);S.stack.push({uid:'t'+(S.nextId++),kind:'ability',name:c.name,text:ab.text,controller:'p1',srcUid:'${u}',src:srcOfObj(compute(S).X.objs['${u}']),units:[{actions:ab.do,parts:[],targets:[],targets2:[]}],params:{},forced:false});resolveTop();return 0`);
    h.log(n,h.js(`const o=compute(S).X.objs['${u}'];JSON.stringify([o.name,o.p,o.t,!!hasKw(o,'Flying'),Z('p1','library').length])`));
  }
};
