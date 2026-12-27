// Aura mise en jeu par un effet (bibliothèque, main, cimetière) : hôte choisi, sinon elle reste dans sa zone (303.4f-g).
module.exports=async(W,h)=>{
  const res=acts=>h.js(`S.stack=[{uid:'s1',kind:'trigger',name:'t',controller:'p1',srcUid:null,src:{name:'t',controller:'p1',colors:[],types:[],sub:[],kws:[]},params:{},ev:{},units:[{label:'',targets:[],parts:[],duration:'eot',actions:${JSON.stringify(acts)}}]}];topRun(()=>resolveTop());0`);
  for(const [zone,hotes] of [['library',['Grizzly Bears','Memnite']],['hand',['Memnite']],['graveyard',[]],['graveyard',['Grizzly Bears','Memnite']]]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));0`);
    for(const n of hotes)await h.add(n,'battlefield','p1');await h.add('Holy Strength',zone,'p1');
    res([{do:'chooseFromZone',who:'you',from:[zone],filter:{subtypes:['Aura']},n:1,dest:'battlefield',ask:1}]);
    const vu=[];let n=0;while(n++<4&&h.js(`!!pick`)){const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a;vu.push(q.key.split(':')[0]);const v=q.key.startsWith('au')?(o.find(x=>/Memnite/.test(x[1]))||o[0])[0]:o[0][0];h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}
    h.log(zone,hotes.length,'hôtes | questions',vu.join()||'-','|',h.js(`const X=compute(S).X;S.perms.filter(p=>p.card.name==='Holy Strength').map(p=>'attachée à '+(X.objs[p.attachedTo]?.name||'rien')).join()||'pas en jeu, reste '+['hand','library','graveyard'].filter(z=>Z('p1',z).some(e=>e.card.name==='Holy Strength')).join()`));}
};
