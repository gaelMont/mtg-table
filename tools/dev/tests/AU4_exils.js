// Exils « jusqu'à ce que la source parte » (610.3) non encore testés, et Aura de retour hors résolution : choix d'hôte (303.4f).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;toast='';S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));0`);
  const drive=rep=>{let n=0;while(n++<8&&h.js(`!!(pick&&pick.qs)`)){const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a;const v=rep(q,o);h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}};
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}render();0`);
  const etb=u=>h.js(`emit({type:'etb',uid:'${u}',player:'p1'});0`);
  const leave=u=>h.js(`removePerm('${u}','gy',compute(S).X);render();0`);
  const zones=()=>h.js(`'bf p2 '+S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).sort().join()+' | exil '+Z('p2','exile').map(e=>e.card.name).sort().join()+' | main '+Z('p2','hand').map(e=>e.card.name).sort().join()`);
  const bf=['Colossal Dreadmaw','Grizzly Bears','Sol Ring','Sol Ring','Hill Giant'];
  for(const nom of ['Aligned Hedron Network','Banishment','Consulate Crackdown','Deputy of Detention','Pinnacle Starcage','Brain Maggot','Intellect Devourer']){
    reset();for(const n of bf)await h.add(n,'battlefield','p2');for(const n of ['Forest','Shock'])await h.add(n,'hand','p2');
    const c=await h.add(nom,'battlefield','p1');etb(c);if(nom==='Banishment'||nom==='Deputy of Detention')h.js(`pushPending();S.stack[0].units[0].targets=[S.perms.find(p=>p.card.name==='Sol Ring').uid];0`);run();
    for(let k=0;k<4&&h.js(`!!pick`);k++){drive((q,o)=>(o.find(x=>/Sol Ring|Shock/.test(x[1]))||o.find(x=>x[0]==='P:p2')||o[0])[0]);run();if(h.js(`!!pick&&!pick.qs`)){h.js(`pick.sel={0:[S.perms.find(p=>p.card.name==='Sol Ring').uid]};render();pick.valid=false;doStack();0`);run();}}
    h.log(nom,':',zones());leave(c);run();h.log('  après départ :',zones());
  }
  // Aura exilée qui revient quand la source part
  for(const mode of ['hors résolution','en résolution']){
    reset();await h.add('Grizzly Bears','battlefield','p1');await h.add('Memnite','battlefield','p1');
    const src=await h.add('Banishment','battlefield','p2');const a=await h.add('Holy Strength','exile','p1');
    h.js(`locate('${a}').e.returnOnLeave='${src}';0`);
    if(mode==='hors résolution')leave(src);else h.js(`S.stack=[{uid:'s1',kind:'trigger',name:'t',controller:'p1',srcUid:null,src:{name:'t',controller:'p1',colors:[],types:[],sub:[],kws:[]},params:{},ev:{},units:[{label:'',targets:['${src}'],tfilter:null,parts:[],duration:'eot',actions:[{do:'destroy'}]}]}];topRun(()=>resolveTop());0`);
    h.log(mode,'| question :',h.js(`pick&&pick.qs?pick.qs[pick.i].q:'-'`));
    drive((q,o)=>o.find(x=>/Memnite/.test(x[1]))[0]);
    h.log('  ',h.js(`const X=compute(S).X;S.perms.filter(p=>p.card.name==='Holy Strength').map(p=>'attachée à '+(X.objs[p.attachedTo]?.name||'rien')).join()||'pas en jeu'`));
  }
  // la créature qui revient en même temps ne peut pas être l'hôte
  reset();const s2=await h.add('Banishment','battlefield','p2');for(const n of ['Grizzly Bears','Holy Strength']){const id=await h.add(n,'exile','p1');h.js(`locate('${id}').e.returnOnLeave='${s2}';0`);}
  leave(s2);h.log('retour simultané :',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).join()`),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`));
};
