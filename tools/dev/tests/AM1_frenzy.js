// Experimental Frenzy : dessus de bibliothèque, rien depuis la main (101.2, 702.62a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];for(const z in S.players[0].zones)S.players[0].zones[z]=[];S.active='p1';S.step='main1';0`);
  await h.add('Experimental Frenzy','battlefield','p1');
  const top=await h.add('Grizzly Bears','library','p1');
  const hb=await h.add('Lightning Bolt','hand','p1');
  const hl=await h.add('Forest','hand','p1');
  const per=(id,z)=>h.js(`(()=>{R={X:compute(S).X};return !!permission(locate('${id}').e.card,'${id}','${z}','p1')})()`);
  h.log('permission dessus',per(top,'library'));
  const ban=(id)=>h.js(`(()=>{const X=compute(S).X;const c=locate('${id}').e.card;return rulesOf(X,['cantBeCast']).some(({r})=>match({...cardAsObj(c,'p1'),castFrom:'hand'},r.filter,X,{controller:'p1'}))})()`);
  h.log('sort de la main interdit',ban(hb));
  h.log('terrain de la main',h.js(`(()=>{const X=compute(S).X;return !!landBan(locate('${hl}').e.card,'p1','hand',X)})()`));
  h.js(`render();0`);
  await h.jsa(`openCheck(locate('${hb}').e.card,'p1','cast',{fromZone:'hand',cid:'${hb}'});return 0;`).catch(e=>h.log('openCheck',e.message));
  await h.sleep(50);
  h.log('refus affiché',h.js(`document.body.textContent.includes('Experimental Frenzy') && !!pick`));
  const rb=await h.add('Rift Bolt','hand','p1');
  h.js(`pick=null;render();0`);
  h.log('suspension',h.js(`(()=>{R={...R,X:compute(S).X};return String(timing(locate('${rb}').e.card,'p1','act',{k:'suspend'}).ok)})()`));
};
