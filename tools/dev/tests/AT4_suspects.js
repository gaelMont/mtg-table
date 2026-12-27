// Suspects : exil « jusqu'à ce que la source parte » (610.3), Deep-Cavern Bat facultatif, Disciple, Doors of Durin, bounce facultatif.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));0`);
  const drive=rep=>{let n=0;const vu=[];while(n++<8&&h.js(`!!pick`)){const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a;vu.push(q.key.split(':')[0]);const v=rep(q,o);h.js(`answer(${JSON.stringify(v)})`);}return vu.join();};
  const zones=()=>h.js(`['hand','exile'].map(z=>z+' '+Z('p2',z).map(e=>e.card.name).sort().join()).join(' | ')+' | bf p2 '+S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).join()`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}render();0`);
  const etb=u=>h.js(`emit({type:'etb',uid:'${u}',player:'p1'});0`);
  const leave=u=>h.js(`removePerm('${u}','gy',compute(S).X);render();0`);
  for(const [nom,prend] of [['Deep-Cavern Bat',1],['Deep-Cavern Bat',0],['Kitesail Freebooter',1]]){
    reset();for(const n of ['Shock','Forest'])await h.add(n,'hand','p2');await h.add('Opt','hand','p2');
    const b=await h.add(nom,'battlefield','p1');etb(b);run();
    drive((q,o)=>q.pickN?(prend?[o.find(x=>/Shock/.test(x[1]))[0]]:[]):(o.find(x=>/Shock/.test(x[1]))||o.find(x=>x[0]==='P:p2')||o[0])[0]);run();
    h.log(nom,prend?'':'(rien pris)',zones());leave(b);run();h.log('  après départ',zones());}
  reset();await h.add('Grizzly Bears','battlefield','p2');const l=await h.add('Temporary Lockdown','battlefield','p1');etb(l);run();h.log('Lockdown',zones());leave(l);run();h.log('  après départ',zones());
  const d=await h.add('Disciple of the Ring','battlefield','p1');h.log('Disciple exige un exil',h.js(`S.perms.find(p=>p.uid==='${d}').card.activations[0].extra[0].kind`));
  for(const [oui,carte] of [[1,'Grizzly Bears'],[0,'Grizzly Bears'],[1,'Forest']]){reset();await h.add('Island','library','p1');await h.add('Island','library','p1');await h.add(carte,'library','p1');h.js(`const L=Z('p1','library');const i=L.findIndex(e=>e.card.name===${JSON.stringify(carte)});L.unshift(...L.splice(i,1));0`);
    const dw=await h.add('Doors of Durin','battlefield','p1');await h.add('Llanowar Elves','battlefield','p1');
    h.js(`const c=S.perms.find(x=>x.uid==='${dw}').card;S.stack=[{uid:'s1',kind:'trigger',name:'t',controller:'p1',srcUid:'${dw}',src:{name:c.name,controller:'p1',colors:[],types:[],sub:[],kws:[]},params:{},ev:{},units:[{label:'',targets:[],parts:[],duration:'eot',actions:c.abilities[0].do}]}];topRun(()=>resolveTop());0`);
    drive((q,o)=>q.pickN?(q.key.startsWith('g')&&oui?[o[0][0]]:[]):o[0][0]);
    h.log('Doors',oui?'oui':'non',carte,'| trample/hexproof',h.js(`S.effects.map(e=>e.duration).join()`),'| bf',h.js(`S.perms.map(p=>p.card.name).join()`),'| dessus',h.js(`Z('p1','library')[0]?.card.name`),'| bib',h.js(`Z('p1','library').length`));}
  for(const oui of [1,0]){reset();await h.add('Forest','library','p2');const i=await h.add('Dimensional Infiltrator','battlefield','p1');
    h.js(`openCheck(null,null,'ability','${i}',0);pick.sel={0:['P:p2']};render();pick.valid=false;doStack();topRun(()=>resolveTop());0`);drive((q,o)=>oui?'yes':'no');
    h.log('Infiltrator',oui?'oui':'non','| bf',h.js(`S.perms.length`),'| main p1',h.js(`Z('p1','hand').length`));}
};
