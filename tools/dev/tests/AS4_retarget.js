// Changer une cible (115.7) ou copier (707.10) fait « devenir la cible » : la garde (ward) se déclenche.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const ward=await h.add('Waterfall Aerialist','battlefield','p2');
  const run=(act,nt)=>h.js(`(()=>{S.stack=[{uid:'s900',kind:'spell',name:'Bolt',card:{name:'Bolt',types:['Instant']},controller:'p1',units:[{targets:['${bear}'],tfilter:{types:['Creature']},maxT:1,actions:[]}],params:{}}];S.pending=[];const so={uid:'s901',name:'Test',controller:'p1',params:{},units:[]};const X=compute(S).X;runActions([${act}],so,X,['S:s900'],{'${nt}:x.0:s900':['${ward}']},'k:x');return S.pending.map(t=>t.srcName).join(',')||'aucun déclenchement';})()`);
  h.log('cible changée :',run(`{do:'changeTargets'}`,'ct'));
  h.log('copie avec nouvelle cible :',run(`{do:'copySpell'}`,'nt'));
};
