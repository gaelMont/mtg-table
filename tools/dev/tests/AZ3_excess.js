// Aegar : blessures en excédent (120.10), condition Géant/Sorcier/sort.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts={};0`);
  const ae=await h.add('Aegar, the Freezing Flame','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const d=[];for(let i=0;i<6;i++)d.push(await h.add('Colossal Dreadmaw','battlefield','p2'));
  const hit=(s,t,n)=>h.js(`(()=>{const X=compute(S).X;dealDmg(srcOfObj(X.objs['${s}']),'${t}',${n},false,X);const k=S.pending.length;S.pending=[];return k;})()`);
  h.log('ours 8 (ni géant ni sorcier)',hit(bear,d[0],8));
  h.log('Aegar 6 (létal juste)',hit(ae,d[1],6));
  h.log('Aegar 8',hit(ae,d[2],8));
  hit(ae,d[3],2);h.log('Aegar 2 puis ours 5',hit(bear,d[3],5));
  const lot=(a,b,t,n,m)=>h.js(`(()=>{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${a}']),'${t}',${n},false,X);dealDmg(srcOfObj(X.objs['${b}']),'${t}',${m},false,X);flushBatch(X);const k=S.pending.length;S.pending=[];return k;})()`);
  h.log('simultané 3+4',lot(ae,bear,d[4],3,4));
  h.log('sort 9',h.js(`(()=>{const X=compute(S).X;dealDmg({controller:'p1',name:'Sort',colors:[],types:['Instant'],sub:[],kws:[],uid:null,isSpell:1},'${d[5]}',9,false,X);const k=S.pending.length;S.pending=[];return k;})()`));
  const m=h.js(`P_('p1')&&Z('p1','library').length`);
  const e=await h.add('Colossal Dreadmaw','battlefield','p2');
  h.js(`(()=>{const X=compute(S).X;dealDmg(srcOfObj(X.objs['${ae}']),'${e}',7,false,X);pushPending();return 0;})()`);
  h.js(`putCard('p1','library',{name:'X',types:['Land'],sub:[],colors:[],abilities:[]});0`);
  const n0=h.js(`Z('p1','hand').length`);h.js(`resolveTop();0`);h.log('pioche',h.js(`Z('p1','hand').length`)-n0);
  const elf=await h.add('Llanowar Elves','battlefield','p2');
  const z=await h.add('Lightning Strike','hand','p1');
  h.js(`S.pending=[];S.stack=[];openCheck(Z('p1','hand').find(e=>e.id==='${z}').card,'p1','cast',null,null,'${z}');pick.sel={'0':['${elf}']};render();doStack();resolveTop();0`);
  h.log('Lightning Strike sur 1/1',h.js(`S.pending.map(t=>t.srcName).join(',')`),'blessures',h.js(`S.perms.find(p=>p.uid==='${elf}')?.damage??'mort'`));
};
