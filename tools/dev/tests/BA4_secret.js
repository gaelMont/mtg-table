// « Regarder » (701.20e) : le nom n'entre pas dans le journal commun ; « révéler » (701.20a) reste public.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;delete S.priv;S.log=[];for(const z of ['hand','library'])Z('p1',z).length=0;0`);
  const run=(acts,ans,txt)=>h.js(`runActions(${JSON.stringify(acts)},{controller:'p1',name:'Test',params:{},remCards:[],text:${JSON.stringify(txt||'')}},compute(S).X,[],${JSON.stringify(ans||{})},'t').join(' ')`);
  const seen=()=>h.js(`JSON.stringify((S.priv||[]).map(x=>x.pid+' '+x.txt))`);
  const peek={do:'peek',who:'you',n:1,reveal:true,remember:true,optional:true,revealValid:{types:['Creature']}};
  for(const r of ['no','yes']){await reset();await h.add('Grizzly Bears','library','p1');h.log(r,'|',run([peek,{do:'moveRem',dest:'hand'}],{'rv:0:p1':[r]}));h.log(' privé',seen());}
  await reset();await h.add('Grizzly Bears','library','p1');h.log('révèle d\'office |',run([{do:'peek',who:'you',n:1,reveal:true}]));
  await reset();await h.add('Grizzly Bears','library','p1');h.log('regard puis main |',run([{do:'peek',who:'you',n:1,remember:true},{do:'moveRem',dest:'hand'}]));
  for(const [t,x] of [['fouille','Look at the top card. Put it into your hand.'],['fouille révélée','You may reveal a creature card and put it into your hand.']]){await reset();await h.add('Grizzly Bears','library','p1');h.log(t,'|',run([{do:'dig',who:'you',n:1,take:1,dest:'hand',rest:'bottom'}],{'g:0:p1':[h.js(`Z('p1','library')[0].id`)]},x));}
  await reset();h.js(`privNote('p1','x');render();0`);h.log('panneau',h.js(`document.getElementById('priv').textContent`));
};
