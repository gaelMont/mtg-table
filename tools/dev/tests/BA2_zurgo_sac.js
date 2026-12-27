// Zurgo, Thunder's Decree : jetons Guerrier insacrifiables pendant ton étape de fin (701.21, 101.2)
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.combat=null;pick=null;S.active='p1';S.phase='main1';render();0`);
  const mob=(z)=>h.jsa(`const c=await dbCard("Zurgo, Thunder's Decree");const so={name:c.name,controller:'p1',params:{},srcUid:${z?`'${z}'`:'null'}};runActions([{do:'token',name:'tk:r_1_1_warrior',n:2,atEot:'sac'}],so,compute(S).X,[],{},'m');render();return S.delayed.length;`);
  const tk=()=>h.js(`S.perms.filter(p=>p.card.token).length`);
  const can=()=>h.js(`(()=>{const X=compute(S).X;return S.perms.filter(p=>p.card.token).map(p=>sacBlocked(X.objs[p.uid],X)?'non':'oui').join(',')})()`);
  const fin=()=>h.js(`enterStep('end');if(S.pending.length)pushPending();for(let i=0;i<4&&S.stack.length;i++)resolveTop();render();0`);
  for(const [avec,actif] of [[1,'p1'],[0,'p1'],[1,'p2']]){
    clr();const z=avec?await h.add("Zurgo, Thunder's Decree",'battlefield','p1'):null;
    h.js(`S.active='${actif}';0`);await mob(z);
    h.log('zurgo',avec,'actif',actif,'phase principale, sacrifiable',can());
    fin();h.log('après étape de fin, jetons',tk());
  }
};
