// Silver Scrutiny : flash seulement si X <= 3 (601.3b). Sigil Blessing : +3/+3 à la cible, +1/+1 aux autres créatures.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];S.active='p2';S.phase='main1';S.turn=4;0`);
  const t=x=>h.jsa(`R.X=compute(S).X;const c=clone(await dbCard('Silver Scrutiny'));pick={mode:'check',kind:'cast',card:c,player:'p1',fromZone:'hand',sel:{},x:${x}};const t=timing(c,'p1','cast');pick=null;return t.ok?'autorisé':'interdit'`);
  h.log('adverse X=3 :',await t(3),'· X=4 :',await t(4));
  h.js(`S.active='p1';0`);h.log('son tour X=4 :',await t(4));
  const a=await h.add('Grizzly Bears'),b=await h.add('Grizzly Bears'),c=await h.add('Grizzly Bears','battlefield','p2');
  const pt=await h.jsa(`const c=await dbCard('Sigil Blessing');S.stack.push({uid:'s1',kind:'spell',name:c.name,card:clone(c),controller:'p1',src:{controller:'p1',colors:c.colors,types:c.types,name:c.name},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${a}']}],params:{},forced:false});resolveTop();const X=compute(S).X;return ['${a}','${b}','${c}'].map(u=>X.objs[u].p+'/'+X.objs[u].t).join(' ')`);
  h.log('cible, autre, adverse :',pt);
};
