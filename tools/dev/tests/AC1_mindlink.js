// Mindlink Mech : « devient piloté » pour la première fois du tour (702.122c-d), copie avec exceptions (707.9b).
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';render();0`);
  const v=await h.add('Mindlink Mech'),b=await h.add('Grizzly Bears'),m=await h.add('Serra Angel'),z=await h.add('Isamaru, Hound of Konda'),o=await h.add('Hill Giant');
  h.js(`S.pending=[];0`);
  const crew=u=>{h.js(`pick=null;openCheck(null,null,'ability','${v}',0);(pick.xs??={})[0]=['${u}'];render();doStack();0`);};
  const run=()=>{for(let g=0;g<12&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(pick&&pick.mode==='choice'){}else if(S.pending.length)pushPending();else resolveTop();render();0`);if(h.js(`!!(pick&&pick.mode==='choice')`))break;}};
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${v}'];return o.name+' '+o.p+'/'+o.t+' '+o.types.join(' ')+' '+(o.sub||[]).join(' ')+' vol='+hasKw(o,'flying')})()`);
  crew(m);crew(z);
  h.js(`resolveTop();resolveTop();render();0`);
  h.log('déclenchements',h.js(`S.pending.filter(t=>t.srcUid==='${v}').length`));
  h.js(`pushPending();render();0`);
  h.log('candidats',h.js(`(()=>{const X=compute(S).X,f=X.objs['${v}'].abilities.find(a=>a.kind==='triggered').target;return ['${b}','${m}','${z}','${o}'].map(u=>X.objs[u].name+':'+match(X.objs[u],f,X,{src:'${v}',controller:'p1'})).join(' | ')})()`));
  h.js(`resolveTop();render();0`);h.log('copie',pt());
  h.js(`S.effects=S.effects.filter(e=>e.duration!=='eot');render();0`);h.log('fin du tour',pt());
};
