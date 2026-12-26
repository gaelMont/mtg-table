// addPerm ne lit plus un état périmé : la source d'une condition part juste avant l'arrivée (614.12).
module.exports=async(W,h)=>{
  const src=await h.add('Grizzly Bears','battlefield','p2');
  const go=()=>h.js(`(()=>{const u=addPerm({name:'Ours',types:['Creature'],p:2,t:2,abilities:[]},'p2').uid;return S.perms.find(p=>p.uid===u).controller;})()`);
  h.js(`S.emblems=[{name:'Test',controller:'p1',statics:[],triggers:[],reps:[{kind:'replacement',text:'t',rep:{type:'etbControlYou',filter:{types:['Creature']},condition:{count:{of:{types:['Creature'],controller:'opp'},min:1}}}}]}];render()`);
  h.log('condition posée',JSON.stringify(h.js(`S.emblems[0].reps[0].rep.condition`)));
  h.log('source présente',go());
  h.js(`S.perms=[];render();addPerm({name:'Source',types:['Creature'],p:1,t:1,abilities:[]},'p2');render();S.perms=[]`);
  h.log('source retirée juste avant',go());
};
