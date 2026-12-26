// Orcish Conscripts et Okk : restrictions de groupe à l'attaque et au blocage (508.1c, 509.1b).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.effects=[];S.combat=null;S.active='p1';S.phase='combat';S.turn=5;atkSel={};blkSel={};blkSel2={};render();0`);
  const add=async(n,pid)=>{const u=await h.add(n,'battlefield',pid);h.js(`S.perms.find(p=>p.uid==='${u}').enteredTurn=0;render();0`);return u;};
  const atk=ids=>h.js(`atkSel={${ids.map(u=>`'${u}':'p2'`)}};attackIssues(R.X).map(t=>t.split(' : ').slice(0,2).join(' : ')).join(' / ')||'ok'`);
  const can=u=>h.js(`canAttack(S.perms.find(p=>p.uid==='${u}'),R.X.objs['${u}'],R.X).join(' / ')||'ok'`);
  reset();const c=await add('Orcish Conscripts','p1'),b=await add('Grizzly Bears','p1');
  h.log('conscrits, 1 autre :',can(c));
  const b2=await add('Grizzly Bears','p1');
  h.log('conscrits, 2 autres :',can(c),'| seul',atk([c]),'| à trois',atk([c,b,b2]));
  reset();const k=await add('Okk','p1'),s=await add('Grizzly Bears','p1');
  h.log('okk, petit ours :',can(k));
  const g=await add('Craw Wurm','p1');
  h.log('okk + guivre :',atk([k,g]),'| avec ours',atk([k,s]));
  // blocage
  reset();const a=await add('Grizzly Bears','p1');const bc=await add('Orcish Conscripts','p2'),bk=await add('Okk','p2'),w=await add('Craw Wurm','p2'),o=await add('Grizzly Bears','p2');
  h.js(`atkSel={'${a}':'p2'};ensureCombat().attackers={'${a}':'p2'};render();0`);
  const blk=ids=>h.js(`blkSel={${ids.map(u=>`'${u}':'${a}'`)}};blockIssues(R.X).join(' / ')||'ok'`);
  h.log('bloc conscrits + 1 :',blk([bc,o]));h.log('bloc conscrits + 2 :',blk([bc,o,w]));
  h.log('bloc okk + ours :',blk([bk,o]));h.log('bloc okk + guivre :',blk([bk,w]));
};
const prev=module.exports;
module.exports=async(W,h)=>{await prev(W,h);
  // provoquée : l'obligation n'existe que si un groupe légal est possible (508.1d)
  h.js(`S.perms=[];S.effects=[];S.combat=null;S.active='p1';S.phase='combat';atkSel={};0`);
  const c=await h.add('Orcish Conscripts','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${c}').enteredTurn=0;S.perms.find(p=>p.uid==='${c}').goadedBy={p2:1};render();0`);
  const n=()=>h.js(`attackIssues(R.X).filter(t=>t.includes('provoquée')).length`);
  h.log('provoquée seule : obligations',n());
  for(let i=0;i<2;i++){const u=await h.add('Grizzly Bears','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${u}').enteredTurn=0;render();0`);}
  h.log('avec 2 ours : obligations',n());
};
