// Répartition d'une capacité déclenchée annoncée à la mise sur la pile (603.3d) ; doubleur propre au destinataire contre redirection (616.1).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Craw Wurm','battlefield','p2');const b=await h.add('Craw Wurm','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard('Inferno Titan'));const e=putCard('p1','hand',c);cardToBattlefield(takeCard(e.id).e,'p1',{});render();return 0;`);
  h.js(`S.pending[0].sel=['${a}','${b}'];pushPending();0`);
  const q=()=>h.js(`pick&&pick.mode==='choice'?pick.qs[0].q.replace(/^.*?: /,'')+' ['+pick.qs[0].a.map(x=>x[0]).join('')+']':'aucune question'`);
  h.log('à la mise sur la pile :',q());
  h.js(`const d=pick.done;pick=null;d({d:'2'});0`);
  h.log('annoncé',h.js(`JSON.stringify(Object.values(S.stack[0].units[0].div))`),'question restante :',h.js(`!!pick`));
  h.js(`resolveTop();render();0`);
  h.log('blessures',h.js(`S.perms.find(p=>p.uid==='${a}').damage`),h.js(`S.perms.find(p=>p.uid==='${b}').damage`));
  const pariah=async owner=>{h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
    await h.add('Goldnight Castigator','battlefield','p1');const w=await h.add('Craw Wurm','battlefield',owner);
    await h.jsa(`const p=addPerm(clone(await dbCard('Pariah')),'p1',{});p.attachedTo='${w}';render();return 0;`);
    return w;};
  for(const o of ['p1','p2']){const w=await pariah(o);
    h.js(`dealDmg({name:'Choc',controller:'p2',colors:['R'],types:['Instant'],kws:[]},'P:p1',2,false,compute(S).X);0`);
    h.log('auto, créature de',o,': blessures',h.js(`S.perms.find(p=>p.uid==='${w}').damage`));}
  const w=await pariah('p1');
  await h.jsa(`const c=clone(await dbCard('Shock'));S.stack=[{uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p2',src:{controller:'p2',colors:['R'],types:['Instant'],name:c.name,card:c},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['P:p1'],targets2:[]}],params:{},forced:false,thisAb:null}];return 0;`);
  h.js(`resolveTop();render();0`);
  h.log('au choix :',h.js(`pick?pick.qs[0].a.map(x=>x[1]).join(' | '):'aucune question'`));
  h.js(`const d=pick.done,k=pick.qs[0].key;pick=null;d({[k]:'mod'});0`);
  h.log('modification d abord : Craw Wurm (6/4) mort',h.js(`!S.perms.some(p=>p.uid==='${w}')`),'; PV p1',h.js(`P_('p1').life`));
};
