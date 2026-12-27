// Leaf-Crowned Elder : révéler est facultatif ; un terrain révélé ne se joue que s'il reste une pose (701.20a, 305.2, 305.3)
module.exports=async(W,h)=>{
  const u=await h.add('Leaf-Crowned Elder','battlefield','p1');
  const go=async(top,rv,lands)=>{
    h.js(`Z('p1','library').length=0;S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='upkeep';S.landsPlayed=${lands};0`);
    await h.add(top,'library','p1');
    h.js(`emit({type:'step',step:'upkeep',player:'p1'});pushPending();resolveTop();0`);
    const qs=[];for(let i=0;i<4&&h.js(`!!(pick&&pick.qs&&pick.qs[pick.i])`);i++){const k=h.js(`pick.qs[pick.i].key`);qs.push(k.split(':')[0]);h.js(k==='may'?`answer(['yes'])`:`answer(['${rv}'])`);}
    return h.js(`(()=>{const L=S.loop;return 'questions '+${JSON.stringify('')}+'[${qs.join(',')}] '+(L?'sorts '+(L.castable||[]).length+' terrains '+(L.lands||[]).length+(L.lands?.length?(/disabled/.test(castStageHTML(L,()=>'',''))?' (bouton inactif)':' (jouable)'):''):'rien à jouer')})()`);
  };
  h.log('créature, révélée :',await go('Leaf-Crowned Elder','yes',0));
  h.log('créature, non révélée :',await go('Leaf-Crowned Elder','no',0));
  h.log('carte sans type commun :',await go('Grizzly Bears','yes',0));
  h.js(`S.effects.push({uid:'eT',name:'t',label:'t',ts:S.nextTs++,parts:[{layer:'4',op:'addTypes',types:[],subtypes:['Dryad']}],locked:['${u}'],controller:'p1',params:{},duration:'perm'});render()`);
  h.log('terrain, pose libre :',await go('Dryad Arbor','yes',0));
  h.log('terrain, pose déjà faite :',await go('Dryad Arbor','yes',1));
};
