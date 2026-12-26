// Groupe d'attaque ou de blocage légal : restrictions et coûts des autres créatures (508.1c-d, 509.1b-c).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.effects=[];S.combat=null;S.active='p1';S.phase='combat';S.turn=5;atkSel={};blkSel={};blkSel2={};render();0`);
  const add=async(n,pid)=>{const u=await h.add(n,'battlefield',pid);h.js(`S.perms.find(p=>p.uid==='${u}').enteredTurn=0;render();0`);return u;};
  const can=(u,free)=>h.js(`canAttack(S.perms.find(p=>p.uid==='${u}'),R.X.objs['${u}'],R.X,${!!free}).length?'non':'oui'`);
  const goad=u=>h.js(`S.perms.find(p=>p.uid==='${u}').goadedBy={p2:1};render();attackIssues(R.X).filter(t=>t.includes('provoquée')).length`);
  const trio=async()=>{const c=await add('Orcish Conscripts','p1'),a=await add('Grizzly Bears','p1'),b=await add('Grizzly Bears','p1');return [c,a,b];};
  reset();let [c]=await trio();h.log('libre : attaque',can(c),'| obligation',goad(c));
  reset();[c]=await trio();await add('Silent Arbiter','p2');h.log('Silent Arbiter : attaque',can(c),'| obligation',goad(c));
  reset();[c]=await trio();await add('Ghostly Prison','p2');h.log('Ghostly Prison : attaque en payant',can(c),'| sans payer',can(c,true),'| obligation',goad(c));
  // une compagne qui doit payer ne compte pas pour l'obligation
  reset();let a,b;[c,a,b]=await trio();await h.jsa(`addPerm(await dbCard('Oppressive Rays'),'p2',{attachedTo:'${a}'});render();return 0`);
  h.log('compagne taxée : en payant',can(c),'| sans payer',can(c,true));
  const block=async(extra)=>{reset();const x=await add('Grizzly Bears','p1');const u=await add('Orcish Conscripts','p2'),v=await add('Grizzly Bears','p2');await add('Grizzly Bears','p2');if(extra)await extra(v);
    h.js(`ensureCombat().attackers={'${x}':'p2'};render();0`);const f=free=>h.js(`canBlock(S.perms.find(p=>p.uid==='${u}'),R.X.objs['${u}'],R.X.objs['${x}'],R.X,${free}).length?'non':'oui'`);return f(false)+' | sans payer '+f(true);};
  h.log('bloc libre :',await block());
  h.log('bloc Silent Arbiter :',await block(()=>add('Silent Arbiter','p1')));
  h.log('bloc compagne taxée :',await block(v=>h.jsa(`addPerm(await dbCard('Oppressive Rays'),'p1',{attachedTo:'${v}'});render();return 0`)));
};
