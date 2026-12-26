// Angrath -3 : vol de créature, dégagement, sacrifice différé seulement si valeur de mana 3 ou moins (603.7).
module.exports=async(W,h)=>{
  for(const nom of ['Grizzly Bears','Colossal Dreadmaw']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
    const w=await h.add('Angrath, the Flame-Chained','battlefield','p1');
    const c=await h.add(nom,'battlefield','p2');
    h.js(`S.perms.find(p=>p.uid==='${c}').tapped=true;0`);
    h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${w}');const c=p.card;const a=c.activations[1];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:a.label,card:c,controller:'p1',src:srcOfCard(c,'p1'),srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:['${c}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();})();0`);
    const st=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${c}');if(!p)return 'partie';const o=compute(S).X.objs['${c}'];return 'contrôleur '+o.controller+' ; engagée '+!!p.tapped})()`);
    h.log(nom,'après -3 :',await st(),'; différées',h.js('S.delayed.length'));
    h.js(`enterStep('end');pushPending();for(let i=0;i<6&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
    h.log(nom,'étape de fin :',await st());
  }
};
