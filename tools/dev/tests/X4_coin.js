// Krark's Thumb : chaque lancer devient deux pièces, une ignorée (614.1a, 705).
module.exports=async(W,h)=>{
  const seq=v=>h.js(`(()=>{let i=0;const V=${JSON.stringify(v)};Math.random=()=>V[i++%V.length];})()`);
  // 0.9 = pile, 0.1 = face
  seq([0.9,0.1]);h.log('sans pouce',h.js(`[coinFor('p1'),coinFor('p1')].join()`));
  await h.add("Krark's Thumb",'battlefield','p1');
  seq([0.9,0.1]);h.log('garde face',h.js(`coinFor('p1')`));
  seq([0.9,0.1]);h.log('garde pile',h.js(`coinFor('p1',false)`));
  seq([0.9]);h.log('deux piles',h.js(`coinFor('p1')`));
  seq([0.9,0.1]);h.log('adversaire',h.js(`coinFor('p2')`));
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p2');
  seq([0.9,0.1]);
  h.log('flipEach',h.js(`(()=>{const so={controller:'p1',name:'t'};runActions([{do:'flipEach',filter:{types:['Creature']}}],so,compute(S).X,[],{},'t');return so._chosen.map(u=>S.perms.find(p=>p.uid===u).controller).join();})()`));
  seq([0.9,0.1]);
  h.log('flipCoin',h.js(`runActions([{do:'flipCoin',win:[],lose:[]}],{controller:'p1',name:'t'},compute(S).X,[],{},'t').join(' ')`));
  seq([0.9,0.1]);
  h.log('flipMany',h.js(`(()=>{const so={controller:'p1',name:'t'};runActions([{do:'flipMany',n:3}],so,compute(S).X,[],{},'t');return so.params.flipWins;})()`));
};
