// Créatures sans coût dans l'index : seules les cartes réellement sans coût de mana restent vides (202.1b).
module.exports=async(W,h)=>{
  const fs=require('fs'),path=require('path'),db=f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../../../www/db',f),'utf8'));
  for(const [f,L] of [['cards_index.json',db('cards_index.json')],['search.json',db('search.json').rows]])
    h.log(f,L.filter(r=>/Creature/.test(r[2])&&!/Land/.test(r[2])&&!r[1]).map(r=>r[0]).join(', '));
  for(const n of ['Anavolver','The Fourteenth Doctor']){const u=await h.add(n);h.log(n,h.js(`(()=>{const c=S.perms.find(p=>p.uid==='${u}').card;return c.cost+' '+c.mv+' '+c.p+'/'+c.t;})()`));}
};
