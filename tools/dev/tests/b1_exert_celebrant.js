// Combat Celebrant : épuisé en attaquant, dégage les autres créatures et ajoute une phase de combat ; pas deux fois par tour (701.43a, 506.1)
module.exports=async(W,h)=>{
  const cc=await h.add('Combat Celebrant','battlefield','p1');
  const gb=await h.add('Grizzly Bears','battlefield','p1');
  const eb=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.active='p1';S.phase='attack';S.stack=[];S.pending=[];for(const u of ['${gb}','${eb}'])S.perms.find(p=>p.uid===u).tapped=true;0`);
  const st=()=>h.js(`['${cc}','${gb}','${eb}'].map(u=>{const p=S.perms.find(x=>x.uid===u);return p.card.name.slice(0,6)+(u==='${eb}'?'(p2)':'')+':'+(p.tapped?'engagé':'dégagé')+(p.noUntapNext?'+épuisé':'')}).join(' ; ')+' ; phases ajoutées '+(S.addPh||[]).length`);
  const atk=async(ex)=>{h.js(`atkSel={'${cc}':'p2'};exSel=${ex?`{'${cc}':1}`:'{}'};declareAttackers(true);0`);h.js(`pushPending();0`);h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);};
  h.log('avant',await st());
  await atk(false);
  h.log('attaque sans épuiser',await st());
  h.js(`S.perms.find(p=>p.uid==='${cc}').tapped=false;S.perms.find(p=>p.uid==='${gb}').tapped=true;0`);
  await atk(true);
  h.log('attaque en épuisant',await st());
  h.js(`S.perms.find(p=>p.uid==='${cc}').tapped=false;S.perms.find(p=>p.uid==='${gb}').tapped=true;0`);
  await atk(true);
  h.log('2e épuisement le même tour : sans effet',await st());
};
