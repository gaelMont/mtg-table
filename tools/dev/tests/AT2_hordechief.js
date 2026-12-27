// Brutal Hordechief : les créatures adverses doivent bloquer et l'activateur choisit les blocages
module.exports=async(W,h)=>{
  const c=await h.add('Brutal Hordechief','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`const p=S.perms.find(x=>x.uid==='${c}');const a=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop({});0`);
  h.js(`S.active='p1';S.phase='attack';ensureCombat();const p=S.perms.find(x=>x.uid==='${c}');p.summoning=false;S.combat.attackers['${c}']='p2';0`);
  h.log('choisit',h.js(`blockChooser(compute(S).X)?.pid||'-'`));
  h.log('sans blocage',h.js(`blkSel={};blockIssues(compute(S).X).join(' ; ')||'ok'`));
  h.log('avec blocage',h.js(`blkSel={'${b}':'${c}'};blockIssues(compute(S).X).join(' ; ')||'ok'`));
  h.js(`S.emblems=[];S.combat=null;0`);
  h.log('après le tour',h.js(`ensureCombat();blockChooser(compute(S).X)?.pid||'-'`));
};
