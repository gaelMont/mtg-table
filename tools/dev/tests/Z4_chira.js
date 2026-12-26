// Chira, All In : pièces (une fois par lancer simultané), défausse au hasard, modes au hasard, dés.
module.exports=async(W,h)=>{
  h.js('S.perms=[];0');
  await h.add('Chira, All In');await h.add('Grizzly Bears','hand');await h.add('Grizzly Bears','hand');
  const n=(code)=>h.js(`(()=>{S.pending=[];${code};return S.pending.filter(t=>/Chira/.test(t.srcName)).length;})()`);
  const run=a=>`runActions(${JSON.stringify(a)},{controller:'p1',name:'t',params:{}},compute(S).X,[],{},'t')`;
  h.log('pièce',n(run([{do:'flipCoin',heads:[],tails:[]}])),'| 3 pièces simultanées',n(run([{do:'flipCoin',coins:3}])));
  h.log('défausse au hasard',n(run([{do:'discard',who:'you',n:2,mode:'random'}])),'| dé',n(run([{do:'rollDice',sides:6}])));
  h.log('pioche',n(run([{do:'draw',who:'you',n:1}])),'| ciblée par toi',n(`emit({type:'becomesTarget',uid:S.perms[0].uid,by:'p1'},compute(S).X)`));
  h.log('pièce adverse',n(`coinFor('p2')`));
  const c=await h.add('Cult of Skaro');
  h.log('mode au hasard',n(`Math.random=()=>0.9;emit({type:'attacks',uid:'${c}',defender:'p2'},compute(S).X);pushPending()`),'| mode mis sur la pile :',h.js(`S.stack[S.stack.length-1].units[0].label.split(' ')[0]`));
};
