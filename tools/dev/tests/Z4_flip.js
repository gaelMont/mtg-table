// Pile ou face (705) : sans annonce, aucun vainqueur ; Krark's Thumb remplace chaque pièce de flipEach séparément.
module.exports=async(W,h)=>{
  h.js('S.perms=[];0');
  await h.add("Krark's Thumb");const a=await h.add('Grizzly Bears');await h.add('Hill Giant','battlefield','p2');
  const go=ans=>h.js(`(()=>{S.pending=[];let i=0;Math.random=()=>[0.1,0.9][i++%2];const so={controller:'p1',name:'t',params:{}};const m=runActions([{do:'flipEach',filter:{types:['Creature']}}],so,compute(S).X,[],${ans},'t');return m.join(' ').match(/concernée : (.*?) \\(705/)[1]+' | tirages gagnés ou perdus : '+S.pending.filter(t=>/Flip$/.test(t.ab.on.event)).length;})()`);
  await h.add('Karplusan Minotaur','battlefield','p2');
  h.log('par défaut',go('{}'));
  h.log('exception sur son Ours',go(`{'fe:0':['${a}']}`));
  h.log('question',h.js(`(()=>{const q=[];qActs([{do:'flipEach',filter:{types:['Creature']}}],{controller:'p1',name:'t'},compute(S).X,[],'t',q);return q.map(x=>x.key.split(':')[0]+' '+x.opts.length).join()})()`));
};
