// Choix « exact » : une recherche facultative ou d'une carte avec qualité permet de ne rien trouver (701.23b) ; « une carte » doit être trouvée (701.23d).
module.exports=async(W,h)=>{
  const run=async(name,extra)=>{h.js(`pick=null;S.perms=[];S.stack=[];S.active='p1';S.phase='main1';for(const z of Object.keys(P_('p1').zones))P_('p1').zones[z]=[];0`);
    for(const n of ['Grizzly Bears','Hill Giant','Sol Ring','Island'])await h.add(n,'library','p1');
    await h.jsa(`const c=clone(await dbCard('${name}'));const sp=c.spell||{actions:c.abilities.find(a=>a.do||a.actions)?.do};const acts=(c.spell?c.spell.actions:c.abilities.flatMap(a=>a.do||[])).filter(x=>x.do==='chooseFromZone');S.stack.push({uid:'sx',kind:'spell',name:c.name,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:c.types},units:[{...unitOf({actions:acts.map(x=>({...x,...${JSON.stringify(extra||{})}}))},''),targets:[]}],params:{}});topRun(()=>resolveTop());return 1;`);
    h.log(name,extra?JSON.stringify(extra):'',':',h.js(`pick?pick.qs[pick.i].q.replace(/^.*?choisi[st] /,'').replace(/ dans | \\(Card\\).*pour .*/,' | ')+' [min '+pick.qs[pick.i].pickMin+']'+(/ne rien trouver/.test(pick.qs[pick.i].q)?' (peut ne rien trouver)':''):'-'`));};
  await run('Final Parting');
  await run('Final Parting',{optional:1});
  await run('Burning-Rune Demon');
  h.log('  une seule carte :',h.js(`String(pickErr(pick.qs[pick.i],[pick.qs[pick.i].opts[0][0]]))`));
};
