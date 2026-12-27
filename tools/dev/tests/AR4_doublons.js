// un seul fichier par carte dans tools/cards ; Intrude on the Mind résolu en entier avec le fichier conservé
const fs=require('fs'),path=require('path');
module.exports=async(W,h)=>{
  const D=path.join(__dirname,'../../cards');const n=fs.readdirSync(D).map(f=>JSON.parse(fs.readFileSync(path.join(D,f))).name);
  h.log('doublons :',n.filter((x,i)=>n.indexOf(x)!==i).join(', ')||'aucun');
  h.js(`S.perms=[];S.stack=[];S.pending=[];Z('p1','hand').length=0;Z('p1','library').length=0;Z('p1','graveyard').length=0;0`);
  for(let i=0;i<6;i++)await h.add('Grizzly Bears','library');
  const c=require('../../cards/Intrude on the Mind.json');
  h.js(`S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Intrude',text:'x',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'x',kws:[]},srcUid:null,units:[{actions:${JSON.stringify(c.spell.actions)},parts:[],targets:[],targets2:[],label:''}],params:{}});resolveTop();0`);
  for(let g=0;g<6&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,Math.min(q.pickN||1,2)).map(o=>o[0]):q.a?q.a[0][0]:'yes')})`);}
  h.log('main :',h.js(`Z('p1','hand').length`),'cimetière :',h.js(`Z('p1','graveyard').length`));
  h.log('Thopter :',h.js(`JSON.stringify(S.perms.map(p=>[p.card.name,p.counters]))`));
};
