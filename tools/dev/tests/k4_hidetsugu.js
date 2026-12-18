// Heartless Hidetsugu : blessures à chaque joueur égales à la moitié de ses PV, arrondie à l'inférieur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=21;P_('p2').life=15;0`);
  const u=await h.add('Heartless Hidetsugu','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${u}');p.summoning=false;p.enteredTurn=-9;p.tapped=false;0`);
  const act=()=>{h.js(`const p=S.perms.find(x=>x.uid==='${u}');const e=p.card.activations[0];p.tapped=true;S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);};
  const pv=()=>h.js(`P_('p1').life+'/'+P_('p2').life`);
  act();h.log('21 et 15 PV',await pv());
  h.js(`P_('p1').life=1;P_('p2').life=0;0`);act();h.log('1 et 0 PV',await pv());
  h.js(`P_('p1').life=-4;P_('p2').life=2;0`);act();h.log('-4 et 2 PV',await pv());
};
