// Aventure / présage : sur la pile, seules les couleurs de la face lancée (715.3, 720.3)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  const id=await h.add('Stonehide Ancient','exile','p1');
  h.js(`S.emblems.push({name:'Trois couleurs',controller:'p1',duration:'eot',triggers:[],reps:[],cards:['${id}'],statics:[{rule:{type:'mayPlay',zone:'exile',remembered:1,filter:{nColors:3}}}]});0`);
  for(const [face,lab] of [[0,'créature'],[1,'présage']])h.log(lab,h.js(`(()=>{R.X=compute(S).X;const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}',${face});const c=spellCard(pick);const r='mana colors3 '+catOk('colors3',{card:c})+' permission '+!!permission(c,'${id}','exile','p1');pick=null;return r})()`));
  h.log('sur la pile (présage)',h.js(`(()=>{const c=locate('${id}').e.card;S.stack.push({uid:'sx',card:c,face:1,omen:true,controller:'p1',kind:'spell',units:[]});const o=cardAsObj(c,'p1');S.stack.pop();return o.name+' '+o.colors.join('')+' '+o.types.join()+' vm '+o.mv})()`));
};
