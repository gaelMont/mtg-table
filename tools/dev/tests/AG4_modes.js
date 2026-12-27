// Stormcage Containment Facility (Plane) et Running Is Useless (Scheme) : modes Planechase et Archenemy absents du moteur, restent partielles.
module.exports=async(W,h)=>{
  for(const n of ['Stormcage Containment Facility','Running Is Useless'])h.log(n,':',await h.jsa(`const c=await dbCard(${JSON.stringify(n)});return c.types.join(' ')+' '+c.cov`));
};
