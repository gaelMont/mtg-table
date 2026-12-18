// Décomposé (702.147a) : ne peut pas bloquer ; quand elle attaque, sacrifiée à la fin du combat. Jeton Zombie décomposé et créature qui le gagne.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const z=await h.jsa(`const c=(await dbCard('tk:b_2_2_zombie_decayed'))||(DBTOK&&DBTOK['tk:b_2_2_zombie_decayed']);const p=addPerm(clone(c),'p1');p.sick=false;render();return p.uid`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const ab=u=>h.js(`compute(S).X.objs['${u}'].abilities.map(a=>a.kind+(a.hid?'*':'')).join(',')`);
  h.log('capacites du jeton :',await ab(z));
  h.log('peut bloquer :',h.js(`(()=>{const X=compute(S).X;const bp=S.perms.find(x=>x.uid==='${z}');S.active='p2';const r=canBlock(bp,X.objs['${z}'],X.objs['${b}'],X);S.active='p1';return r.length?'non':'oui'})()`));
  h.js(`S.active='p1';S.phase='attack';S.perms.find(p=>p.uid==='${z}').summoningSick=false;atkSel={'${z}':'p2'};declareAttackers(true);0`);
  h.js(`pushPending();0`);h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('differes apres attaque :',h.js(`(S.delayed||[]).map(d=>d.step+':'+d.text).join(' | ')`));
  h.log('present avant la fin du combat :',h.js(`S.perms.some(p=>p.uid==='${z}')`));
  h.js(`S.stack=[];S.pending=[];S.combat&&(S.combat.fsDone=true);0`);
  for(let i=0;i<4&&h.js(`S.perms.some(p=>p.uid==='${z}')`);i++){h.js(`S.stack=[];S.pending=[];nextStep(true);pushPending();for(let k=0;k<5&&S.stack.length;k++)resolveTop();0`);h.log(' etape',h.js(`S.phase`));}
  h.log('present apres la fin du combat :',h.js(`S.perms.some(p=>p.uid==='${z}')`));
  h.log('Ghouls Night Out : parties accordees',await h.jsa(`const c=await dbCard("Ghouls' Night Out");registerCard(c);return c.spell.parts.filter(p=>p.op==='addAbility').map(p=>p.ability.kind).join(',')`));
};
