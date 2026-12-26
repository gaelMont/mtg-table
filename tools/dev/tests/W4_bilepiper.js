// Sloppity Bilepiper : la cascade est accordée au prochain sort de CRÉATURE (oracle), texte affiché compris.
module.exports=async(W,h)=>{
  const c=await h.jsa("const c=await dbCard('Sloppity Bilepiper');return c.activations[0].actions[0].statics[0]");
  h.log(c.text,'|',c.rule.filter.types.join());
};
