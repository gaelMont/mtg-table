// Complétion (702.150a) et capacités de Vraska, Betrayal's Sting.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=(S.turn||1)+1;S.ts={spells:{},cast:[]};S.pool={};S.mpool={};P_('p1').life=40;P_('p2').poison=0;Z('p1','hand').length=0;0`);
  const cast=async(phy,lands)=>{reset();for(let i=0;i<lands;i++)await h.add('Swamp','battlefield','p1');
    const c=await h.add("Vraska, Betrayal's Sting",'hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.phyLife=${phy};render();0`);
    const ok=h.js(`!!(pick&&pick.pay&&pick.pay.ok)`);if(ok)h.js(`doStack();resolveTop();render();0`);
    h.log('phyrexian par PV',phy,'|',lands,'terrains | payable',ok,'| loyauté',h.js(`S.perms.find(p=>p.card.name.startsWith('Vraska'))?.counters.loyalty??'-'`),'| PV',h.js(`P_('p1').life`),'| terrains engagés',h.js(`S.perms.filter(p=>p.tapped).length`));};
  await cast(false,6);await cast(true,6);await cast(false,5);await cast(true,5);await cast(true,4);
  const act=(u,i,tg)=>h.js(`openCheck(null,null,'ability','${u}',${i});pick.sel={'0':['${tg}']};render();doStack();resolveTop();render();pick=null;0`);
  const vr=async()=>{reset();return h.add("Vraska, Betrayal's Sting",'battlefield','p1');};
  let v=await vr();const b=await h.add('Serra Angel','battlefield','p2');act(v,1,b);
  h.log('-2 :',h.js(`(()=>{const o=compute(S).X.objs['${b}'];return o.types.join(' ')+' | '+o.sub.join(' ')+' | P/T '+o.p+' | '+o.abilities.map(a=>a.kind+' '+(a.text||a.name)).join(' ; ')})()`));
  for(const n of [0,4,11]){v=await vr();h.js(`P_('p2').poison=${n};S.perms.find(p=>p.uid==='${v}').counters.loyalty=9;0`);act(v,2,'P:p2');h.log('-9 : poison',n,'->',h.js(`P_('p2').poison`));}
};
