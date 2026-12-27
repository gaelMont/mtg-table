// Volcanic Offering : adversaire désigné pour la seconde cible (601.4) ; copie : toutes les cibles peuvent changer (115.7d, 707.10c)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const l1=await h.add('Wasteland','battlefield','p2'),l2=await h.add('Reliquary Tower','battlefield','p2'),l3=await h.add('Strip Mine','battlefield','p2');
  const c1=await h.add('Grizzly Bears','battlefield','p2'),c2=await h.add('Ancient Brontodon','battlefield','p2');
  const id=await h.add('Volcanic Offering','hand','p1');
  h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');pick.sel={'0':['${l1}'],'0b':['${l2}'],'1':['${c1}'],'1b':['${c2}']};render();0`);
  const n=h.js(`opps('p1').length`),btn=()=>h.js(`document.querySelectorAll('[data-act="osel2"]').length`);
  h.log('adversaires',n,'; boutons pour désigner :',btn()>0||n<2);
  h.js(`const b=[...document.querySelectorAll('[data-act="osel2"]')];b.filter(x=>x.dataset.ui==='0').pop()?.click();0`);
  h.js(`const b=[...document.querySelectorAll('[data-act="osel2"]')];b.filter(x=>x.dataset.ui==='1').pop()?.click();0`);
  h.js(`doStack();0`);
  h.log('adversaire retenu :',h.js(`S.stack.at(-1).units.map(u=>!!u.by2).join()`));
  const res=h.js(`(()=>{const t=S.stack.at(-1),X=compute(S).X;const so={uid:'sF',name:'Fork',controller:'p1',units:[],params:{}};const A={},keys=[];
    for(const q of ['0:0','0b:0','1:0','1b:0'])keys.push(q);
    const a={do:'copySpell'};const B={};for(let i=0;i<8;i++){try{runActions([{do:'copySpell',chooseNew:1}],so,X,['S:'+t.uid],B,'z');break;}catch(e){if(!e.__need)throw e;const k=e.__need.key;B[k]=k.endsWith('0b:0')?'${l3}':'keep';keys.push(k.split(':').slice(-2).join(':'));}}
    const c=S.stack.at(-1);return keys.slice(4).join(' ')+' | seconde cible copiée = Strip Mine : '+(c.units[0].targets2[0]==='${l3}')+' ; original inchangé : '+(t.units[0].targets2[0]==='${l2}')})()`);
  h.log('emplacements proposés :',res);
  // vrai sort de copie (questions préalables) : la créature choisie par l'adversaire (4e emplacement) peut changer
  h.js(`S.stack=S.stack.slice(0,1);0`);
  const rv=await h.add('Reverberate','hand','p1');
  const r=h.js(`(()=>{const o=S.stack[0];const l=locate('${rv}');openCheck(l.e.card,'p1','cast',null,null,'${rv}');pick.sel={'0':['S:'+o.uid]};doStack();const qs=questions(S.stack.at(-1),compute(S).X);const A={};for(const q of qs)A[q.key]=/:3$/.test(q.key)?['${c1}']:[];resolveTop(A);const c=S.stack.at(-1);return qs.length+' questions ; 4e cible copiée = Grizzly Bears : '+(c.copy&&c.units[1].targets2[0]==='${c1}')+' ; autres gardées : '+(c.units[0].targets[0]==='${l1}'&&c.units[0].targets2[0]==='${l2}'&&c.units[1].targets[0]==='${c1}')})()`);
  h.log(r);
};
