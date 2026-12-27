// AF4 : un nom choisi est validé par l'index, même si la carte n'est chargée nulle part (201.4, 201.4b à 201.4f).
module.exports=async(W,h)=>{
  const ask=(f)=>h.js(`window.__r=null;pick={mode:'choice',qs:[{key:'nm',q:'nom',input:'x',nameFilter:${f}}],i:0,A:{},tmp:[],done:A=>{window.__r=A.nm}};0`);
  for(const [n,f] of [['Carte Inventee','{}'],['Insectile Aberration','{}'],['Stomp','{}'],['Bala Ged Sanctuary',"{types:['Land']}"],['Bala Ged Recovery',"{types:['Land']}"],['Sol Ring',"{notTypes:['Land','Artifact']}"],['Lightning Bolt','{}'],['Fire // Ice','{}']]){
    ask(f);h.js(`answer(${JSON.stringify(n)});0`);await h.sleep(300);h.log(n,f==='{}'?'':f,':',h.js(`window.__r===${JSON.stringify(n)}`)?'admis':'refusé');}
};
