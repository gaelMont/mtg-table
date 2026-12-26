// Basri Ket -2 : déclenchement retardé ce tour-ci, autant de Soldats attaquants que d'attaquants non-jetons ; 506.3a pour un joueur non attaquant.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.combat=null;0`);
  const b=await h.add('Basri Ket','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
  h.js(`{const so={srcUid:'${b}',controller:'p1',name:'Basri Ket',params:{},src:{controller:'p1',name:'Basri Ket',types:[],colors:[],kws:[]}};const X=compute(S).X;runActions(S.perms.find(p=>p.uid==='${b}').card.activations[1].actions,so,X,[],{});}0`);
  h.js(`{for(const p of S.perms)p.sick=false;S.phase='attack';atkSel={};for(const p of S.perms)if(p.card.name==='Grizzly Bears')atkSel[p.uid]='p2';declareAttackers(true);pushPending();}0`);
  h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log(h.js(`'soldats='+S.perms.filter(p=>p.card.name==='Soldier').length+' attaquants='+Object.keys(S.combat.attackers).length+' engagés='+S.perms.filter(p=>p.card.name==='Soldier'&&p.tapped).length`));
  h.js(`{const so={srcUid:'${b}',controller:'p2',name:'x',params:{},src:{controller:'p2',name:'x',types:[],colors:[],kws:[]}};runActions([{do:'token',name:'tk:w_1_1_soldier',n:1,tapped:1,attacking:'choose'}],so,compute(S).X,[],{});}0`);
  h.log('jeton du défenseur :',h.js(`'attaquants='+Object.keys(S.combat.attackers).length`));
  // +1 et -6
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.combat=null;S.phase='main1';0`);
  const k=await h.add('Basri Ket','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p1');
  const act=(i,t)=>h.js(`{const a=S.perms.find(p=>p.uid==='${k}').card.activations[${i}];const so={srcUid:'${k}',controller:'p1',name:'Basri Ket',params:{},src:{controller:'p1',name:'Basri Ket',types:[],colors:[],kws:[]}};runActions(a.actions,so,compute(S).X,${t},{});}0`);
  act(0,`['${g}']`);h.log('+1 :',h.js(`'marqueurs='+(S.perms.find(p=>p.uid==='${g}').counters['+1/+1']||0)`));
  act(2,'[]');h.js(`S.phase='bcombat';emit({type:'step',step:'bcombat',player:'p1'},compute(S).X);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('emblème :',h.js(`{const X=compute(S).X;Object.values(X.objs).filter(o=>o.types.includes('Creature')).map(o=>o.name+' '+o.p+'/'+o.t).join(', ')}`));
};
