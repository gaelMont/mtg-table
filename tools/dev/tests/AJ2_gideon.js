// Gideon, Champion of Justice : +1 compte les créatures de l'adversaire ciblé ; 0 : force fixée à la résolution (608.2h), blessures prévenues ; -15 : exile les autres permanents
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';render();0`);
  const g=await h.add('Gideon, Champion of Justice','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');await h.add('Forest','battlefield','p1');
  h.js(`S.pending=[];S.perms.find(p=>p.uid==='${g}').counters={loyalty:4};render();0`);
  const run=()=>{for(let i=0;i<8&&h.js(`!!(S.pending.length||S.stack.length)`);i++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);};
  const act=(i,tg)=>{h.js(`S.perms.forEach(p=>{delete p.loyaltyUsed;delete p.loyUsed;});S.turn++;openCheck(null,null,'ability','${g}',${i});${tg?`pick.sel[0]=['${tg}'];`:''}render();doStack();0`);run();};
  const st=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${g}');if(!p)return 'Gideon absent';const o=compute(S).X.objs['${g}'];return 'loyauté '+(p.counters.loyalty||0)+' ; '+o.types.join(' ')+' ; '+(o.types.includes('Creature')?o.p+'/'+o.t:'-')})()`);
  act(0,'P:p2');h.log('+1 sur p2 (2 créatures) :',st());
  act(1);h.log('0 :',st());
  h.js(`S.perms.find(p=>p.uid==='${g}').counters.loyalty+=3;render();0`);h.log('marqueurs ajoutés ensuite :',st());
  h.log('5 blessures (prévenues) :',h.js(`(()=>{const X=compute(S).X;dealDmg({uid:S.perms.find(p=>p.card.name==='Grizzly Bears'&&p.controller==='p2').uid,name:'Grizzly Bears',controller:'p2'},'${g}',5,false,X);render();const p=S.perms.find(x=>x.uid==='${g}');return 'loyauté '+p.counters.loyalty+' ; marquées '+(p.damage||0)})()`));
  h.js(`S.emblems=[];render();0`);h.log('sans prévention, 3 blessures :',h.js(`(()=>{const X=compute(S).X;dealDmg({name:'Test',controller:'p2'},'${g}',3,false,X);const p=S.perms.find(x=>x.uid==='${g}');return 'loyauté '+p.counters.loyalty+' ; marquées '+(p.damage||0)})()`));
  h.js(`S.perms.find(p=>p.uid==='${g}').counters.loyalty=16;S.effects=[];render();0`);
  act(2);h.log('-15 :',st(),'; restent',h.js(`S.perms.map(p=>p.card.name).join(', ')`));
};
