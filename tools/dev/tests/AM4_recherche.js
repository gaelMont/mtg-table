// « peut chercher » refusé : ni recherche ni mélange ; chercher sans rien prendre : mélange (701.23b)
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;Z('p1','library').length=0;Z('p2','library').length=0;0`);
  for(const p of ['p1','p2'])for(const n of ['Forest','Grizzly Bears','Island'])await h.add(n,'library',p);
  const tl=await h.add('Wastes','battlefield','p2');
  const c=await h.jsa(`return (await dbCard('Demolition Field')).activations[0]`);
  const run=(ans)=>h.js(`(()=>{const so={controller:'p1',srcUid:null,name:'Demolition Field',params:{},text:${JSON.stringify("That land's controller may search their library. You may search your library.")}};let n=0;const sh=shuffleLib;shuffleLib=p=>{n++;sh(p);};const m=runActions(${JSON.stringify(c.actions.slice(1))},so,compute(S).X,['${tl}'],${ans},'x');shuffleLib=sh;return n+' mélange(s), terrains '+S.perms.filter(p=>p.card.name==='Forest').length+' : '+m.join(' ');})()`);
  h.log('refus des deux',run(`{'z:0:p2':['__nosearch'],'z:1:p1':['__nosearch']}`));
  h.js(`globalThis.__q=questions({controller:'p1',name:'t',text:'You may search your library for a card.',units:[{actions:[{do:'chooseFromZone',from:['library'],who:'you',n:1,dest:'hand',shuffle:true}],targets:[]}]},compute(S).X);0`);
  h.log('option proposée',h.js(`JSON.stringify((globalThis.__q||[]).map(q=>q.opts&&q.opts.at(-1)[0]))`));
  h.log('rien trouvé',run(`{'z:0:p2':[],'z:1:p1':[]}`));
};
