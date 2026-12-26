// Actions absentes (verbcheck) et clé de filtre « sub » : champion, devinette, suites d'exil, contre + destruction
module.exports=async(W,h)=>{
  h.js(`window.J=(acts,src,aff,pick)=>{const p=S.perms.find(x=>x.uid===src);const so={uid:'j',controller:'p1',srcUid:src,src:p,name:p?p.card.name:'sort',params:{},units:[]};const A={},seen=[];S._resolving=so;for(let i=0;i<9;i++){try{const m=runActions(clone(acts),so,compute(S).X,aff||[],A,'t');render();return{seen,m,so}}catch(e){if(!e.__need)throw e;seen.push(e.__need);A[e.__need.key]=pick(e.__need)}}}`);
  const card=u=>`S.perms.find(p=>p.uid==='${u}').card`;
  // 702.72a : le champion ne vise qu'une Faerie
  const mc=await h.add('Mistbind Clique');await h.add('Grizzly Bears');await h.add('Spellstutter Sprite');
  h.log('champion :',h.js(`J([${card(mc)}.abilities.find(a=>a.on&&a.on.event==='etb').do[0]],'${mc}',[],q=>[]).seen[0].opts.map(o=>o[1]).join(', ')`));
  // Head of the Hunt : exil puis capacité réflexive
  await h.add('Head of the Hunt');const g=await h.add('Grizzly Bears','battlefield','p2');
  h.log('chef de meute :',h.js(`destroyPerm('${g}',compute(S).X);S.players[1].zones?0:0;S.pending.filter(t=>/Head of the Hunt/.test(t.srcName)).map(t=>t.ab.do[0].name).join()`));
  // The Darkness Crystal : 2 PV
  h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Head of the Hunt');S.pending=[];render()`);await h.add('The Darkness Crystal');const g2=await h.add('Grizzly Bears','battlefield','p2');
  h.log('cristal : PV',h.js(`const a=P_('p1').life;destroyPerm('${g2}',compute(S).X);P_('p1').life-a`));
  // Toymaker : raté puis deviné
  const tm=await h.add("The Toymaker's Trap");await h.add('Island','library');await h.add('Island','library');
  const act=`${card(tm)}.abilities[0].do`;
  h.log('devinette ratée :',h.js(`const a=P_('p2').life,n=Z('p1','hand').length;J(${act},'${tm}',[],q=>q.key.startsWith('ngc')?'2':'4');[a-P_('p2').life,Z('p1','hand').length-n].join()`));
  h.log('nombres proposés ensuite :',h.js(`const r=J(${act},'${tm}',[],q=>'3');r.seen[0].a.map(x=>x[0]).join('')+' ; piège restant '+S.perms.filter(p=>p.uid==='${tm}').length`));
  // Green Slime : capacité contrecarrée, source détruite
  const rk=await h.add('Sol Ring','battlefield','p2');
  h.log('gelée :',h.js(`S.stack.push({uid:'ab1',kind:'ability',name:'x',controller:'p2',srcUid:'${rk}',src:S.perms.find(p=>p.uid==='${rk}'),units:[],params:{}});J([{do:'counterTarget',destroyPermanent:1}],'${tm}',['S:ab1'],q=>0);[S.stack.some(s=>s.uid==='ab1'),S.perms.some(p=>p.uid==='${rk}')].join()`));
  // Intrude on the Mind : Thopter avec un marqueur par carte mise au cimetière
  for(let i=0;i<5;i++)await h.add('Forest','library');
  const it=h.js(`dbCard('Intrude on the Mind')`);const ic=await it;W.__ic=ic;
  h.log('thopter :',h.js(`J(window.__ic.spell.actions,null,[],q=>q.key.startsWith('tp1')?q.opts.slice(0,2).map(o=>o[0]):q.key.startsWith('tp2')?'1':(q.a?q.a[0][0]:q.opts.slice(0,1).map(o=>o[0])));const r2=0;S.perms.map(p=>p.card.name+':'+(p.counters["+1/+1"]||0)).filter(x=>x.includes('Thopter')).join()+' | main '+Z('p1','hand').length+' cim '+Z('p1','graveyard').map(e=>e.card.name).join()`));
  // Push the Limit : sacrifice différé
  await h.add('Smuggler\'s Copter','graveyard');W.__pl=await h.js(`dbCard('Push the Limit')`);
  h.log('limite :',h.js(`const n=S.delayed.length;J(window.__pl.spell.actions,null,[],q=>0);[S.perms.some(p=>p.card.name==="Smuggler's Copter"),S.delayed.length-n].join()`));
  // capacité accordée par niveau
  const kz=await h.add('Kazandu Tuskcaller');
  h.log('niveau 2 :',h.js(`const p=S.perms.find(p=>p.uid==='${kz}');p.counters.level=2;render();actsOf(p).length`));
};
