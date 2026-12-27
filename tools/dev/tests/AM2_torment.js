// Everlasting Torment : pas de gain de PV, prévention impossible, flétrissure sur toutes les blessures (120.3d), contact mortel conservé
module.exports=async(W,h)=>{
  const t=await h.add('Everlasting Torment','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Colossal Dreadmaw','battlefield','p2');const c=await h.add('Colossal Dreadmaw','battlefield','p2');
  h.js(`{const X=compute(S).X;dealDmg(X.objs['${a}'],'${b}',2,true,X);dealDmg({...X.objs['${a}'],kws:['deathtouch']},'${c}',1,false,X);}0`);
  h.log('marqueurs',h.js(`JSON.stringify(S.perms.filter(p=>p.uid==='${b}'||p.uid==='${c}').map(p=>[p.counters['-1/-1']||0,p.damage]))`));
  h.js(`applySBA();0`);
  h.log('contact mortel, morte',h.js(`!S.perms.some(p=>p.uid==='${c}')`));
  h.log('PV',h.js(`gainP('p1',5);lifeAdd('p2',-3);S.players.slice(0,2).map(p=>p.life).join(' ')`));
};
