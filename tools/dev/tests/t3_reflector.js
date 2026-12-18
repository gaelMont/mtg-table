// Reflector Mage : rebond, puis le propriétaire ne peut pas lancer de sort du même nom jusqu'au prochain tour de son contrôleur.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.emblems=[];0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const hb=await h.add('Grizzly Bears','hand','p2');const hg=await h.add('Hill Giant','hand','p2');const hb1=await h.add('Grizzly Bears','hand','p1');
  const chk=(id,pid)=>h.js(`(()=>{const l=locate(${JSON.stringify(id)});const c=l.e.card;const keep=S.active;S.active='${pid}';S.phase='main1';S.stack=[];pick={mode:'cast',kind:'cast',card:c,player:'${pid}',fromZone:'hand',modes:null};const t=timing(c,'${pid}','cast');pick=null;S.active=keep;return t.ok?'autorisé':'interdit'})()`);
  h.log('avant : Bears p2',chk(hb,'p2'));
  const m=await h.jsa(`const c=clone(await dbCard('Reflector Mage'));const ab=c.abilities[0];const X=compute(S).X;const uid='s'+(S.nextId++);S.stack.push({uid,kind:'trigger',name:c.name,text:ab.text,card:c,controller:'p1',src:{card:c,controller:'p1',uid:null,name:c.name},srcUid:null,perm:null,units:[{...unitOf({actions:ab.do,target:ab.target},''),targets:['${b}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();return S.emblems.length+'|'+Z('p2','hand').map(e=>e.card.name).join(',')+'|'+S.perms.length`);
  h.log('effets | main p2 | champ',m);
  const ids=h.js(`Z('p2','hand').filter(e=>e.card.name==='Grizzly Bears').map(e=>e.id||e.uid)`);
  h.log('Bears (p2) lançable',h.js(`Z('p2','hand').filter(e=>e.card.name==='Grizzly Bears').map(e=>0).length`)>0?chk(h.js(`Z('p2','hand').find(e=>e.card.name==='Grizzly Bears').id`),'p2'):'?');
  h.log('Hill Giant (p2)',chk(hg,'p2'));
  h.log('Bears (p1, autre joueur)',chk(hb1,'p1'));
  h.js(`newTurn();0`);h.log('tour de p2 : Bears',chk(hb,'p2'),'effets',h.js(`S.emblems.length`));
  h.js(`newTurn();0`);h.log('prochain tour de p1 : Bears',chk(hb,'p2'),'effets',h.js(`S.emblems.length`));
};
