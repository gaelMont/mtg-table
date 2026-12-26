// Mot-clé HIDDEN d'échange accordé en cours de partie, après la lecture de la fiche (613.4d)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  const b=await h.add('Wall of Omens','battlefield','p1');
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${b}'];return o.p+'/'+o.t})()`);
  h.log('avant :',pt());
  h.js(`S.effects.push({uid:'e1',name:'t',label:'t',ts:S.nextTs++,parts:[{layer:'6',op:'addAbility',ability:{kind:'keyword',name:"HIDDEN CARDNAME's power and toughness are switched"}}],locked:['${b}'],controller:'p1',params:{},duration:'eot',src:null});0`);
  h.log('accordé :',pt());
};
