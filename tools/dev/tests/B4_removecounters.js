// « Retirez N marqueurs » sans précision de type : N au total, pas N par type (122.1, 608.2d).
module.exports=async(W,h)=>{
  const t=await h.add('Grizzly Bears','battlefield','p2');
  for(const [name,n,upTo] of [['un',1,0],['trois',3,0],['dix',10,0],['jusqu\'à 3',3,1]]){
    h.js(`pick=null;S.stack=[];{const p=S.perms.find(p=>p.uid==='${t}');p.counters={'+1/+1':2,charge:2,shield:2};}S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Test',text:'t',card:{name:'Test',types:['Artifact']},controller:'p1',src:{controller:'p1'},srcUid:null,perm:null,units:[{...unitOf({target:{},actions:[{do:'removeCounters',to:'target',ctype:'any',n:${n},upTo:${upTo}}]},''),targets:['${t}'],targets2:[]}],params:{},forced:false,thisAb:null});render();resolveTop();0`);
    let q=0;for(;q<6&&h.js(`!!pick?.qs`);q++)h.js(`answer([pick.qs[pick.i].opts[0][0]])`);
    h.log(name,': questions',q,'restent',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${t}').counters)`));
  }
};
