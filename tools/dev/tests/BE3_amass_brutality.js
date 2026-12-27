// Widespread Brutality : amasser Zombie 2 (choix entre deux Armées, sous-type ajouté), puis l'Armée amassée blesse chaque créature non Armée.
module.exports=async(W,h)=>{
  const cast=async(name)=>{for(const l of ['Swamp','Mountain','Mountain','Mountain'])await h.add(l,'battlefield','p1');const u=await h.add(name,'hand','p1');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${u}').card,'p1','cast',null,null,'${u}');render();doStack();0`);};
  const res=(ans)=>{h.js(`resolveTop();0`);let n=0;while(h.js(`!!pick`)&&n++<5){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(ans(q))})`);}};
  const st=()=>h.js(`(()=>{render();return S.perms.filter(p=>!p.card.types.includes('Land')).map(p=>{const o=R.X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' d'+(p.damage||0)+' ['+o.sub.join(' ')+']'}).join(' | ')})()`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Colossal Dreadmaw','battlefield','p2');
  await cast('Widespread Brutality');res(q=>q.opts?[q.opts[0][0]]:'yes');
  h.log('sans Armée :',st());
  h.js(`S.perms=[];addPerm({name:'Orc Army',types:['Creature'],sub:['Orc','Army'],colors:['B'],p:1,t:1,abilities:[],token:true},'p1',{});addPerm({name:'Sliver Army',types:['Creature'],sub:['Sliver','Army'],colors:['B'],p:1,t:1,abilities:[],token:true},'p1',{});0`);
  await h.add('Colossal Dreadmaw','battlefield','p2');
  await cast('Widespread Brutality');res(q=>q.opts?[q.opts[1][0]]:'yes');
  h.log('deux Armées, la 2e choisie :',st());
};
