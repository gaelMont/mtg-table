// « you may put … from your hand onto the battlefield » : on peut refuser, même quand une seule carte convient
const fs=require('fs'),path=require('path');
module.exports=async(W,h)=>{
  const D=path.join(__dirname,'../../cards');let forced=[],nb=0;
  for(const f of fs.readdirSync(D)){const c=JSON.parse(fs.readFileSync(path.join(D,f)));if(!/may put [^.]*from your hand onto the battlefield/i.test(JSON.stringify(c)))continue;
    const walk=x=>{if(x&&typeof x==='object'){if(x.do==='chooseFromZone'&&(x.from||[]).includes('hand')&&x.dest==='battlefield'){nb++;if(!x.optional)forced.push(c.name);}Object.values(x).forEach(walk);}};walk(c);}
  h.log('actions main vers champ de bataille :',nb>=70,'; encore forcées :',forced.join(', ')||'aucune');
  const find=x=>{if(x&&typeof x==='object'){if(x.do==='chooseFromZone'&&(x.from||[]).includes('hand'))return x;for(const v of Object.values(x)){const r=find(v);if(r)return r;}}return null;};
  for(const [name,card] of [['Lure of Prey','Grizzly Bears'],["Gaea's Touch",'Forest'],['Goblin Wizard','Goblin Piker'],['Lt. Arex, Ever-Adapting','Forest'],['Stoneforge Mystic','Short Sword'],['Burgeoning','Forest']]){
    const act=find(require('../../cards/'+name+'.json'));
    for(const veut of [0,1]){
      h.js(`S.perms=[];S.stack=[];S.pending=[];Z('p1','hand').length=0;pick=null;0`);await h.add(card,'hand');
      h.js(`S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'x',text:'x',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'x',kws:[]},srcUid:null,units:[{actions:${JSON.stringify([act])},parts:[],targets:[],targets2:[],label:''}],params:{}});resolveTop();0`);
      const q=h.js(`pick?pick.qs[pick.i]:null`);if(q)h.js(`answer(${JSON.stringify(veut?q.opts.slice(0,1).map(o=>o[0]):[])})`);
      h.log(name,veut?'accepte':'refuse',': question',!!q,q?'min '+q.pickMin:'','; main',h.js(`Z('p1','hand').length`),'; champ',h.js(`S.perms.length`));}
  }
};
