// Juxtapose : échange du contrôle de la créature puis de l'artefact de plus grande valeur de mana ; égalité : le contrôleur choisit (701.12)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';0`);
  const a1=await h.add('Grizzly Bears','battlefield','p1');       // 2
  const a2=await h.add('Hill Giant','battlefield','p1');          // 4
  const b1=await h.add('Llanowar Elves','battlefield','p2');      // 1
  const b2=await h.add('Serra Angel','battlefield','p2');         // 5
  const b3=await h.add('Air Elemental','battlefield','p2');       // 5 (égalité)
  const s1=await h.add('Sol Ring','battlefield','p1');            // 1
  const s2=await h.add('Wayfarer\'s Bauble','battlefield','p2');  // 1
  const own=()=>h.js(`(()=>{const X=compute(S).X;return Object.values(X.objs).filter(o=>!o.types.includes('Land')).map(o=>o.name+':'+o.controller).sort().join(' ')})()`);
  const ans=(who,uid)=>`new Proxy({},{get:(t,k)=>k==='xh:'+${JSON.stringify('')}?undefined:(String(k).startsWith('xh:')&&String(k).endsWith(':${who}')?['${uid}']:undefined)})`;
  const cast=(tgt,pa)=>h.jsa(`const c=clone(await dbCard('Juxtapose'));const e={id:'jx'+(S.nextId++),card:c};const uid='s'+(S.nextId++);S.stack=[];S.pending=[];S.stack.push({uid,kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify([tgt])},targets2:[]}],params:{},forced:false,thisAb:null});resolveTop(${pa});return 1`);
  h.log('avant',await own());
  await cast('P:p2',ans('p2',b3));
  h.log('après (p2 choisit Air Elemental)',await own());
  await cast('P:p2','undefined');
  h.log('second Juxtapose, sans égalité : rééchange',await own());
  await cast('P:p1','undefined');
  h.log('en se ciblant soi-même : rien',await own());
  h.js(`S.perms=S.perms.filter(p=>p.uid!==${JSON.stringify(s2)});S.effects=S.effects.filter(x=>x.name!=='Juxtapose');0`);
  await cast('P:p2',ans('p2',b3));
  h.log('sans artefact adverse : créatures seules',await own());
};
