// Veteran Motorist : « quand elle pilote un Véhicule, ce Véhicule gagne +1/+1 » (702.122c)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';render();0`);
  const v=await h.add("Smuggler's Copter",'battlefield','p1'),m=await h.add('Veteran Motorist','battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.pending=[];0`);
  const crew=u=>{h.js(`openCheck(null,null,'ability','${v}',0);(pick.xs??={})[0]=['${u}'];render();doStack();0`);};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);};
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${v}'];return o.p+'/'+o.t+' '+o.types.join(' ')})()`);
  crew(m);run();h.log('Motorist pilote :',pt(),'engagée',h.js(`!!S.perms.find(p=>p.uid==='${m}').tapped`));
  h.js(`S.effects=[];render();0`);crew(b);run();h.log('un autre pilote :',pt());
};
