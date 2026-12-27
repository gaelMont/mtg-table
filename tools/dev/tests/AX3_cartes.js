// Archive Trap (701.23), Archipelagore (702.140), Archfiend of Despair (119.3)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.active='p1';S.phase='main1';for(const p of S.players){p.life=40;for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  reset();
  const id=await h.add('Archive Trap','hand','p1');await h.add('Island','library','p1');await h.add('Island','library','p2');
  const alt=()=>h.js(`(()=>{const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');const w=waysFor(pick).find(x=>x.w.alt||x.w.k==='alt');let r='absente';if(w){pick.way=w.i;pick.wayObj=w.w;r=wayCond(w.w,pick,compute(S).X).ok?'oui, coût '+(costOf(pick)||'0'):'non';}pick=null;return r})()`);
  h.log('piège sans recherche :',alt());
  h.js(`emit({type:'searched',player:'p1',owner:'p1'},compute(S).X);0`);h.log('je cherche :',alt());
  h.js(`emit({type:'searched',player:'p1',owner:'p2'},compute(S).X);0`);h.log('je cherche chez lui :',alt());
  h.js(`runActions([{do:'chooseFromZone',from:['library'],who:'targetPlayer',filter:{types:['Land']},n:1,dest:'hand'}],{controller:'p1',name:'T',targets:['P:p2']},compute(S).X,['P:p2'],{'z:0:p2':[]},'0');0`);
  h.log('adversaire cherche :',alt(),h.js(`JSON.stringify(S.ts.searchedOwn)`));
  // Archipelagore
  reset();
  const b=await h.add('Grizzly Bears','battlefield','p1');const c1=await h.add('Hill Giant','battlefield','p2');const c2=await h.add('Grizzly Bears','battlefield','p2');
  const arch=await h.add('Archipelagore','hand','p1');
  const mutate=async()=>{await h.jsa(`const c=await dbCard('Archipelagore');S.stack.push({id:'m'+S.nextTs++,kind:'spell',name:c.name,card:clone(c),controller:'p1',perm:true,mutating:true,src:{controller:'p1',colors:['U'],types:['Creature'],name:c.name},units:[{targets:['${b}'],tfilter:{types:['Creature']}}],actions:[],parts:[]});render();resolveTop({mu:'top'});render();`);};
  await mutate();
  h.log('1re mutation : cibles max',h.js(`pendMax(S.pending[0])`));
  h.js(`S.pending[0].sel=['${c1}'];pushPending();resolveTop();render();0`);
  h.log('géant',h.js(`(p=>p.tapped+' '+!!p.noUntapNext)(S.perms.find(p=>p.uid==='${c1}'))`),'ours',h.js(`!!S.perms.find(p=>p.uid==='${c2}').tapped`));
  await mutate();
  h.log('2e mutation : déclenchements (702.140e)',h.js(`S.pending.length`),'cibles max',h.js(`pendMax(S.pending[0])`));
  h.js(`let g=0;while(S.pending.length&&g++<5){S.pending[0].sel=['${c1}','${c2}'];pushPending();}while(S.stack.length&&g++<12)resolveTop();render();0`);
  h.log('les deux engagés',h.js(`['${c1}','${c2}'].every(u=>{const p=S.perms.find(x=>x.uid===u);return p.tapped&&!!p.noUntapNext})`));
  // Archfiend of Despair
  reset();
  await h.add('Archfiend of Despair','battlefield','p1');
  h.js(`render();lifeAdd('p2',-5);lifeAdd('p2',2);lifeAdd('p1',-3);0`);
  h.log('PV avant : p1',h.js(`P_('p1').life`),'p2',h.js(`P_('p2').life`),'(gain annulé)');
  h.js(`emit({type:'step',step:'end',player:'p1'},compute(S).X);S.pending.length&&pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();render();0`);
  h.log('PV après : p1',h.js(`P_('p1').life`),'p2',h.js(`P_('p2').life`));
};
