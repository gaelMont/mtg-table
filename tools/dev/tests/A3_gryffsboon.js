// Gryff's Boon : {3}{W} depuis le cimetière, l'Aura revient attachée à la créature ciblée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0});render();0`);
  await h.add('Hill Giant','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
  await h.jsa(`const c=clone(await dbCard("Gryff's Boon"));const e=putCard('p1','graveyard',c);const u=S.perms.find(p=>p.card.name==='Grizzly Bears').uid;const a=c.zoneActs[0];S.stack.push({uid:'gb',kind:'ability',name:c.name,text:a.label,card:c,fromCard:e.id,zoneSrc:e.id,controller:'p1',srcUid:null,perm:null,src:{...cardAsObj(c,'p1'),uid:'gb'},units:[{...unitOf(a,''),targets:[u]}],params:{},forced:false});resolveTop();render();return 1`);
  h.log(' ',h.js(`(()=>{const a=S.perms.find(p=>p.card.name==="Gryff's Boon");const t=a&&R.X.objs[a.attachedTo];return t?"attachée à "+t.name+' '+t.p+'/'+t.t:'pas revenue'})()`));
};
