// Liliana of the Dark Realms : +1 (recherche d'un Marais), -3 (+X/+X ou -X/-X choisi à la résolution, X = Marais), -6 (emblème : Marais donnent {B}{B}{B}{B}).
module.exports=async(W,h)=>{
  const ab=async(lil,i,tg)=>{h.js(`openCheck(null,null,'ability','${lil}',${i});pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(q.key.startsWith('ac:')?`answer('${ab.choice}')`:`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const pt=(u)=>{h.js(`render()`);return h.js(`(()=>{const o=R.X.objs['${u}'];return o?o.p+'/'+o.t:'mort'})()`);};
  const loy=(l)=>h.js(`S.perms.find(p=>p.uid==='${l}').counters.loyalty`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const lil=await h.add('Liliana of the Dark Realms','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${lil}').counters.loyalty=9;0`);
  for(let i=0;i<3;i++)await h.add('Swamp','battlefield','p1');
  await h.add('Swamp','library','p1');await h.add('Plains','library','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');const w=await h.add('Colossal Dreadmaw','battlefield','p2');
  h.log('+1 : main',h.js(`Z('p1','hand').length`));await ab(lil,0);
  h.log(' main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'loyauté',loy(lil));
  h.js(`S.perms.find(p=>p.uid==='${lil}').pwUsed=0;0`);
  ab.choice='0';h.log('-3 +X/+X (3 Marais) : Bears 2/2 ->');await ab(lil,1,b);h.log(' ',pt(b),'loyauté',loy(lil));
  await h.add('Swamp','battlefield','p1');h.log(' un 4e Marais arrive après : ',pt(b),'(X fixé à la résolution)');
  h.js(`S.perms.find(p=>p.uid==='${lil}').pwUsed=0;0`);
  ab.choice='1';h.log('-3 -X/-X (4 Marais) : Colossal Dreadmaw 6/6 ->');await ab(lil,1,w);h.log(' ',pt(w),'loyauté',loy(lil));
  h.js(`S.perms.find(p=>p.uid==='${lil}').pwUsed=0;0`);
  h.log('-6 : emblème');await ab(lil,2);h.log(' emblèmes',h.js(`(S.emblems||[]).length`),'loyauté',loy(lil));
  const sw=h.js(`S.perms.find(p=>p.controller==='p1'&&p.card.name==='Swamp').uid`);
  h.js(`render();0`);
  h.log(' capacités de mana du Marais',h.js(`manaAbs(R.X.objs['${sw}']).map(x=>x.a.text).join(' / ')`));
  const i2=h.js(`manaAbs(R.X.objs['${sw}']).filter(x=>/(\{B\}){4}/.test(x.a.text)).map(x=>x.i)[0]`);
  h.js(`doManaAb('${sw}',${i2});0`);
  h.log(' réserve après le tap',h.js(`poolText('p1')`));
};
