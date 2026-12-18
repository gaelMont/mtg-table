// Harnais de test : charge le moteur (tools/lab/index.html) dans jsdom, la base de cartes étant lue dans www/db.
// Usage : node tools/dev/th.js tools/dev/tests/xxx.js   (le test exporte async (W,h)=>{...})
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'../..');
async function load(){
  let html=fs.readFileSync(path.join(ROOT,'tools/lab/index.html'),'utf8');
  const end=html.lastIndexOf('</script>');const close=html.lastIndexOf('}',end);
  // accès au cœur du moteur depuis le test : eval dans la portée du script principal
  html=html.slice(0,close)+'\nwindow.__js=(c)=>eval(c);window.__jsa=(c)=>eval("(async()=>{"+c+"})()");\n'+html.slice(close);
  const errs=[];
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
    beforeParse(w){w.fetch=async u=>{const t=fs.readFileSync(path.join(ROOT,'www',String(u).replace(/^\.?\//,'')),'utf8');return{ok:true,json:async()=>JSON.parse(t),text:async()=>t};};
      w.scrollTo=()=>{};w.alert=()=>{};w.confirm=()=>true;w.addEventListener('error',e=>errs.push(String(e.message)));}});
  const W=dom.window;await new Promise(r=>setTimeout(r,300));W.__errs=errs;return W;
}
const h={
  sleep:ms=>new Promise(r=>setTimeout(r,ms)),
  log:(...a)=>console.log(...a),
};
if(require.main===module){(async()=>{
  const W=await load();
  h.js=c=>W.__js(c);h.jsa=c=>W.__jsa(c);
  // ajoute une carte de la base dans une zone : h.add('Grizzly Bears','battlefield','p1')
  h.add=(n,z='battlefield',pid='p1')=>W.__jsa(`const c=await dbCard(${JSON.stringify(n)});if(!c)throw new Error('carte inconnue : '+${JSON.stringify(n)});`+
    (z==='battlefield'?`const p=addPerm(clone(c),'${pid}');render();return p.uid;`:`const e=putCard('${pid}','${z}',clone(c));render();return e.id;`));
  try{await require(path.resolve(process.argv[2]))(W,h);}catch(e){console.log('TEST ERROR',e&&e.stack?e.stack.split('\n').slice(0,3).join(' | '):e);}
  if(W.__errs.length)console.log('PAGE ERROR',W.__errs.slice(0,3).join(' | '));
  process.exit(0);
})();}
module.exports={load};
