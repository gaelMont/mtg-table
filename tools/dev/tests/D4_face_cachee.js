// Sort lancé face cachée : créature 2/2 incolore sans nom ni coût pour les filtres de lancement et à l'arrivée (708.2a, 708.3, 708.4)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts={drawn:{},spells:{},lifeGained:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const probe=async(f)=>{h.js(`S.ts={drawn:{},spells:{}};S.stack=[];S.pending=[];0`);
    return h.jsa(`const c=clone(await dbCard('Willbender'));const e=putCard('p1','hand',c);const i=gWays(c).findIndex(w=>w.faceDown);const pk={kind:'cast',player:'p1',card:c,from:e.id,fromZone:'hand',way:${f}?i:-1,x:0,sel:{}};return JSON.stringify({co:cardAsObj(spellCard(pk),'p1'),kicks:optCostsOf(pk).length,fd:i})`);};
  const view=async f=>{const r=JSON.parse(await probe(f));return `${r.co.name||'(sans nom)'} ${r.co.types} couleurs=${r.co.colors} vm=${r.co.mv}`;};
  h.log('face visible :',await view(false));
  h.log('face cachée  :',await view(true));
  const cast=async(fd)=>{h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Willbender');S.ts={drawn:{},spells:{}};S.stack=[];S.pending=[];0`);
    await h.jsa(`const c=clone(await dbCard('Willbender'));const so={uid:'s'+(S.nextId++),kind:'spell',name:'x',text:'',card:{...c},controller:'p1',owner:'p1',perm:true,faceDown:${fd},turnUp:null,src:srcOfCard(c,'p1'),units:[],params:{}};S.stack.push(so);const v=cardAsObj(so.card,'p1');window.__v=v.name+'|'+v.colors.join('')+'|'+v.mv;resolveTop();return 0`);
    const p=h.js(`(()=>{const p=S.perms.find(p=>p.card.name==='Willbender');const o=compute(S).X.objs[p.uid];return (o.name||'(sans nom)')+' '+o.p+'/'+o.t+' couleurs='+o.colors.join('')})()`);
    h.log(fd?'résolu face cachée :':'résolu face visible :',h.js(`__v`),'->',p);};
  await cast(false);await cast(true);
};
