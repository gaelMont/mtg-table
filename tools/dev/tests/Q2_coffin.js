// Tawnos's Coffin : exil avec Auras et marqueurs notés, retour au dégagement ou au départ du cercueil.
module.exports=async(W,h)=>{
  const P=(u)=>h.js(`(()=>{const p=S.perms.find(q=>q.uid==='${u}');return p?1:0})()`);
  const flush=()=>{for(let i=0;i<6;i++){h.js(`render();pushPending();0`);if(h.js(`S.stack.length`))h.js(`resolveTop();render();0`);}};
  const run=async(how)=>{
    h.js(`S.perms=[];S.stack=[];S.delayed=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players)Z(p.id,'exile').length=0;0`);
    const cof=await h.add("Tawnos's Coffin",'battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p2');
    const au=await h.jsa(`const p=addPerm(clone(await dbCard('Holy Strength')),'p1',{attachedTo:'${b}'});return p.uid;`);
    h.js(`S.perms.find(p=>p.uid==='${b}').counters['+1/+1']=2;S.perms.find(p=>p.uid==='${cof}').tapped=true;render();0`);
    h.js(`runActions([{do:'coffinExile',to:'target'}],{controller:'p1',srcUid:'${cof}',src:{controller:'p1',colors:[],types:[],name:'Coffin',kws:[]},params:{},remembered:[],name:'Coffin'},compute(S).X,['${b}'],{},'k');render();0`);
    h.log(how,': exil',h.js(`S.players.map(p=>Z(p.id,'exile').map(e=>e.card.name).join('+')).join('|')`),'différé',h.js(`S.delayed.length`));
    flush();h.log('  toujours engagé, différé',h.js(`S.delayed.length`));
    if(how==='dégagement')h.js(`S.perms.find(p=>p.uid==='${cof}').tapped=false;0`);
    else h.js(`removePerm('${cof}','gy',compute(S).X);0`);
    flush();
    h.log('  retour',h.js(`(()=>{const X=compute(S).X;return S.perms.filter(p=>p.card.name!=="Tawnos's Coffin").map(p=>{const o=X.objs[p.uid];return p.card.name+' '+p.owner+(o.types.includes('Creature')?' '+o.p+'/'+o.t+(p.tapped?' engagé':'')+' '+JSON.stringify(p.counters):' sur '+(S.perms.find(q=>q.uid===p.attachedTo)||{card:{}}).card.name)}).join(' ; ')})()`));
  };
  await run('dégagement');await run('départ');
};
