// Krark's Thumb : quand gagner est ambigu (l'adversaire profite des tirages gagnés), le joueur choisit (614.1a).
module.exports=async(W,h)=>{
  const seq=()=>h.js(`(()=>{let i=0;Math.random=()=>[0.1,0.9][i++%2];})()`);
  await h.add("Krark's Thumb");
  const q=()=>h.js(`(()=>{const qs=[];qActs([{do:'flipCoin'}],{controller:'p1',name:'t'},compute(S).X,[],'t',qs);return qs.map(x=>x.key.split(':')[0]).join()||'-';})()`);
  h.log('sans ambiguïté',q());
  await h.add('Zndrsplt, Eye of Wisdom','battlefield','p2');
  h.log('avec Zndrsplt adverse',q());
  const flip=a=>h.js(`runActions([{do:'flipCoin',win:[],lose:[]}],{controller:'p1',name:'t'},compute(S).X,[],new Proxy({},{get:(_,k)=>String(k).startsWith('fg:')?'${a}':undefined}),'xx').join(' ').match(/(gagne|perd) le tirage/)[0]`);
  seq();h.log('choix gagner',flip('win'));seq();h.log('choix perdre',flip('lose'));
};
