// Hurkyl, Master Wizard : une carte par type parmi les sorts non-créature du tour (608.2c), reste au-dessous
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='end';S.turn=3;Z('p1','library').length=0;Z('p1','hand').length=0;0`);
  await h.add('Hurkyl, Master Wizard');
  for(const n of ['Shock','Sol Ring','Grizzly Bears','Opt','Forest','Island'])await h.add(n,'library');
  const go=(pickFn)=>h.js(`(()=>{emit({type:'step',step:'end',player:'p1'},compute(S).X);let g=0;const seen=[];while((S.pending.length||S.stack.length)&&g++<20){if(S.pending.length){pushPending();continue;}resolveTop();let A={},n=0;while(pick&&pick.mode==='choice'&&n++<6){for(const q of pick.qs){seen.push(q.q.replace(/.*de type /,'').replace(/ \\?.*/,'')+'['+q.opts.map(o=>o[1])+']');A[q.key]=[q.opts[0][0]];}pick=null;resolveTop(A);}}return seen.join(' ')})()`);
  h.log('aucun sort non-créature : questions=',JSON.stringify(go()));
  h.js(`S.ts.castL={p1:[{name:'a',types:['Instant']},{name:'b',types:['Artifact']},{name:'c',types:['Creature','Enchantment']}]};0`);
  h.log('questions :',go());
  h.log('main:',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(',')`),'| dessus bibli:',h.js(`Z('p1','library')[0].card.name`),'| total',h.js(`Z('p1','library').length`));
};
