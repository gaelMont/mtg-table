// Vesuvan Shapeshifter : à l'arrivée ou face visible, copie une autre créature ; la copie prend fin quand elle est retournée face cachée (707.2, 702.37)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const ang=await h.add('Serra Angel','battlefield','p2');
  const v=await h.jsa(`const c=await dbCard('Vesuvan Shapeshifter');const p=addPerm(clone(c),'p1',{faceDown:true,turnUp:{mana:'{1}{U}',extra:[],k:'morph'}});return p.uid`);
  const st=()=>h.js(`(()=>{const o=compute(S).X.objs['${v}'];const p=S.perms.find(x=>x.uid==='${v}');return (p.faceDown?'face cachée':'face visible')+' : '+(o.name||'(sans nom)')+' '+o.p+'/'+o.t+(o.types.includes('Flying')?'':'')})()`);
  const act=(up)=>{h.js(`S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Test',text:'Test',controller:'p1',src:{name:'Test',controller:'p1'},srcUid:'${v}',units:[{parts:[],actions:[{do:'turnFace',up:${up},to:'self'}],targets:[],targets2:[]}],params:{}});resolveTop();0`);};
  const ans=(id)=>{if(h.js(`pick&&pick.mode==='choice'?1:0`))h.js(`const q=pick.qs[0];const AA={...pick.A,[q.key]:${id?`['${id}']`:'[]'}};const d=pick.done;pick=null;d(AA);0`);};
  h.log('départ',st());
  act(1);ans(ang);h.log('retournée face visible, copie Serra Angel',st());
  act(0);h.log('retournée face cachée',st());
  act(1);ans(ang);act(0);act(1);ans(ang);h.log('retournée deux fois de plus, nouveau choix',st(),'| copies actives',h.js(`S.perms.find(x=>x.uid==='${v}').card.abilities.filter(a=>a.copyEtb).length`));
  act(0);act(1);ans(null);h.log('face visible sans rien copier : 0/0, meurt (704.5f) :',h.js(`S.perms.some(x=>x.uid==='${v}')?'reste':'meurt'`));
  /* arrivée face visible : choix immédiat ; arrivée face cachée : aucun choix */
  h.js(`S.perms=[];S.stack=[];pick=null;0`);
  await h.add('Serra Angel','battlefield','p2');
  const w=await h.jsa(`const c=await dbCard('Vesuvan Shapeshifter');const p=addPerm(clone(c),'p1',{faceDown:true});enterWithChoices(p,compute(S).X);return p.uid`);
  h.log('arrivée face cachée : choix proposé ?',h.js(`pick&&pick.mode==='choice'?'oui':'non'`));
  h.js(`pick=null;0`);
  await h.jsa(`const c=await dbCard('Vesuvan Shapeshifter');const p=addPerm(clone(c),'p1');enterWithChoices(p,compute(S).X);return 1`);
  h.log('arrivée face visible : choix proposé ?',h.js(`pick&&pick.mode==='choice'?'oui':'non'`));
};
