// Vrai lancement face cachée : pas de déclenchement « sort bleu », la réduction « sorts de créature bleus » ignore le sort, et rien au cimetière (708.4)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.active='p1';S.phase='main1';S.ts={drawn:{},spells:{}};0`);
  await h.add('Grizzly Bears','battlefield','p1');
  h.js(`const b=S.perms[0];b.card={...b.card,abilities:[{kind:'triggered',text:'sonde bleue',on:{event:'cast',who:'you',filter:{colors:['U']}},do:[]},{kind:'triggered',text:'sonde créature',on:{event:'cast',who:'you',filter:{types:['Creature']}},do:[]}]};0`);
  for(const fd of [false,true]){
    h.js(`S.stack=[];S.pending=[];pick=null;S.ts={drawn:{},spells:{}};0`);
    const id=await h.add('Willbender','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Willbender').card,'p1','cast',null,null,'${id}');if(${fd})pick.way=gWays(pick.card).findIndex(w=>w.faceDown);pick.pay={ok:true};doStack();0`);
    h.log(fd?'face cachée :':'face visible :',h.js(`S.pending.map(t=>t.ab.text).join(', ')`),'; historique',h.js(`JSON.stringify(S.ts.castL.p1.map(c=>[c.name,c.colors,c.mv]))`));
    h.js(`S.pending=[];resolveTop();0`);
    h.log(' arrivé :',h.js(`(()=>{const p=S.perms.at(-1);const o=compute(S).X.objs[p.uid];return (o.name||'(sans nom)')+' '+o.p+'/'+o.t+' faceDown='+!!p.faceDown})()`));
  }
};
