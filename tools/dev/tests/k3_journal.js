// Investigator's Journal : arrive avec autant de marqueurs suspect que le plus grand nombre de créatures qu'un joueur contrôle (614.1c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const sus=u=>h.js(`(S.perms.find(p=>p.uid==='${u}').counters.suspect||0)`);
  const a=await h.add("Investigator's Journal",'battlefield','p1');h.log('aucune créature',sus(a));
  h.js(`S.perms=[];0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');await h.add('Runeclaw Bear','battlefield','p2');await h.add('Sol Ring','battlefield','p2');
  const b=await h.add("Investigator's Journal",'battlefield','p1');h.log('1 chez moi, 2 chez l\'adversaire (artefact exclu)',sus(b));
  await h.add('Serra Angel','battlefield','p1');await h.add('Hill Giant','battlefield','p1');
  const c=await h.add("Investigator's Journal",'battlefield','p1');h.log('3 chez moi',sus(c));
};
