// Akiri, Fearless Voyager : attaque avec créature équipée (pioche), détachement à la résolution, engagement et indestructible.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.combat=null;0`);
  const ak=await h.add('Akiri, Fearless Voyager');const a=await h.add('Grizzly Bears');const b=await h.add('Grizzly Bears');const e=await h.add('Bonesplitter');
  const run=()=>h.js(`(()=>{let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=[q.opts[0][0]];pick=null;resolveTop(A);}}return 0})()`);
  const attaque=(u)=>h.js(`S.perms.forEach(p=>{p.sick=false;p.tapped=false;p.enteredTurn=0});S.turn=5;S.phase='attack';S.combat=null;render();atkSel={'${u}':'p2'};declareAttackers(true);0`);
  const main=()=>h.js(`Z('p1','hand').length`);
  let m=main();attaque(a);run();h.log('sans équipement, pioche :',main()-m);
  h.js(`S.perms.find(p=>p.uid==='${e}').attachedTo='${a}';render();0`);
  m=main();attaque(a);run();h.log('avec équipement, pioche :',main()-m);
  h.js(`S.perms.forEach(p=>p.tapped=false);S.phase='main1';S.combat=null;render();(()=>{const p=S.perms.find(x=>x.uid==='${ak}');const x=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:x.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(x,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});})();0`);run();
  h.log(h.js(`(()=>{const X=compute(S).X;const p=u=>S.perms.find(x=>x.uid===u);return 'attaché='+!!p('${e}').attachedTo+' engagé='+!!p('${a}').tapped+' indestructible='+hasKw(X.objs['${a}'],'Indestructible')+' autre='+hasKw(X.objs['${b}'],'Indestructible')})()`));
};
