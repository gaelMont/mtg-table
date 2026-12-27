// Recherche vers la main ou le dessus sans « révélez » : le nom ne va pas au journal (400.2) ; avec « révélez » : public.
module.exports=async(W,h)=>{
  for(const n of ['Demonic Tutor','Vampiric Tutor','Mystical Tutor','Sylvan Scrying','Diabolic Tutor']){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.ts={};S.log=[];S.priv=[];pick=null;S.active='p1';S.phase='main1';for(const z of ['hand','library','graveyard'])Z('p1',z).length=0;0`);
    await h.add('Grizzly Bears','library','p1');const cible=n==='Sylvan Scrying'?'Command Tower':n==='Mystical Tutor'?'Counterspell':'Sol Ring';const id=await h.add(cible,'library','p1');
    await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:c.colors,types:c.types,sub:[],name:c.name,isSpell:true,kws:[]},units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false});resolveTop();let g=0;while(pick&&g++<6){const q=pick.qs[pick.i];const o=(q.opts||[]).find(x=>x[0]==='${id}');answer(o?[o[0]]:q.opts?[q.opts[0][0]]:'yes');}return 0`);
    const log=h.js(`S.log.join(' / ')`);h.log(n,'| nom au journal',log.includes(cible),'| note privée',h.js(`S.priv.map(x=>x.txt).join(' ').includes(${JSON.stringify(cible)})`),'| main',h.js(`Z('p1','hand').length`),'dessus',h.js(`Z('p1','library')[0].card.name===${JSON.stringify(cible)}`));
  }
};
