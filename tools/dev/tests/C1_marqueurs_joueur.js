// Retirer des marqueurs d'un joueur : Price of Betrayal, Etched Slith (réflexif), Survivor's Med Kit (122.1).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';Object.assign(P_('p2'),{poison:4,energy:3,experience:2,rad:2});0`);
  const answer=()=>{for(let g=0;g<8&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const st=()=>h.js(`['poison','energy','experience','rad'].map(k=>k+' '+(P_('p2')[k]||0)).join(', ')`);
  const res=async(name,act)=>{await h.jsa(`const c=clone(await dbCard(${JSON.stringify(name)}));const u=${act};S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:{card:c,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(u,''),targets:['P:p2'],targets2:[]}],params:{},forced:false});resolveTop();return 1`);answer();};
  reset();await res('Price of Betrayal','c.spell');h.log('Price of Betrayal :',st());
  reset();await res('Etched Slith',"({actions:c.abilities[1].do[1].ab.do,target:c.abilities[1].do[1].ab.target,parts:[],duration:'eot'})");h.log('Etched Slith :',st());
  reset();const k=await h.jsa(`const c=await dbCard("Survivor's Med Kit");let r=null;const f=n=>{if(!n||typeof n!=='object')return;if(n.target&&JSON.stringify(n).includes('"rad"')&&!r&&(n.actions||n.do||[]).some(x=>x.ctype==='rad'))r=n;Object.values(n).forEach(f);};f(c);window.__u=r;return !!r`);
  if(k){await res("Survivor's Med Kit",'window.__u');h.log("Survivor's Med Kit :",st());}else h.log("Survivor's Med Kit : mode introuvable");
};
