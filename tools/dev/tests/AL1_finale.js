// Finale of Promise : lance l'éphémère et le rituel ciblés sans payer, exil à la place du cimetière, deux copies si X vaut 10 ou plus.
module.exports=async(W,h)=>{
  const D=W.document;
  for(const X of [3,10]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
    for(let i=0;i<12;i++)await h.add('Forest','library','p1');
    const bolt=await h.add('Lightning Bolt','graveyard','p1'),div=await h.add('Divination','graveyard','p1');
    await h.jsa(`const c=clone(await dbCard('Finale of Promise'));S.stack.push({uid:'fp',kind:'spell',name:c.name,text:c.oracle,card:c,src:{name:c.name,controller:'p1',colors:c.colors,types:c.types,kws:[]},controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:['Z:${bolt}'],targets2:['Z:${div}']}],params:{X:${X}},forced:false});resolveTop();render();return 1`);
    h.log('X='+X,'à lancer :',h.js(`(S.loop?.castable||[]).map(id=>locate(id).e.card.name).join()`));
    const click=s=>{const b=D.querySelector(s);if(!b){h.log('  bouton absent',s);return false;}b.click();return true;};
    for(const id of [div,bolt]){click(`[data-act="zcast"][data-c="${id}"]`);
      if(h.js(`!!pick`)){if(id===bolt)click('[data-act="tsel"][data-u="P:p2"]');click('[data-act="dostack"]');}}
    click('[data-act="loopstop"]');
    for(let i=0;i<8&&h.js(`pick?.mode==='choice'`);i++){h.log('  question :',h.js(`pick.qs[pick.i].q`));
      if(!click(i===0?'[data-act="choose"][data-c="P:p1"]':'[data-act="choose"][data-c="keep"]'))break;}
    h.log('  pile',h.js(`S.stack.map(x=>x.name).join(' | ')`));
    h.js(`for(let i=0;i<10&&S.stack.length;i++)resolveTop();render();0`);
    h.log('  PV p2',h.js(`P_('p2').life`),'| PV p1',h.js(`P_('p1').life`),'| main p1',h.js(`Z('p1','hand').length`),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name).sort().join()`),'| cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()`));
  }
  // légalité des cibles : « carte d'éphémère / de rituel de votre cimetière de valeur de mana X ou moins », les deux facultatives
  h.js(`S.stack=[];for(const z of ['graveyard','exile'])Z('p1',z).length=0;render();0`);
  const a=await h.add('Lightning Bolt','graveyard','p1'),b=await h.add('Divination','graveyard','p1'),o=await h.add('Shock','graveyard','p2');
  h.log(await h.jsa(`const c=clone(await dbCard('Finale of Promise'));const u=unitOf(c.spell,'');const X=compute(S).X;const src={controller:'p1',colors:['R'],types:['Sorcery'],kws:[]};const r=(id,f)=>legalAny('Z:'+id,f,{...src},X).ok?'oui':'non';const at=(x,id,f)=>{const s_={...src};S.stack=[{uid:'z',src:s_,params:{X:x}}];const q=legalAny('Z:'+id,f,s_,X);S.stack=[];return q.ok?'oui':'non';};return 'min '+u.minT+'/'+u.minT2+' | X=1 éclair '+at(1,'${a}',u.tfilter)+' divination '+at(1,'${b}',u.tfilter2)+' | X=3 divination '+at(3,'${b}',u.tfilter2)+' | adverse '+at(3,'${o}',u.tfilter)`));
};
