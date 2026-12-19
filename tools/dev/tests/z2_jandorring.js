// Jandor's Ring : « défausse la dernière carte que tu as piochée ce tour-ci » (coût, 118) ; seule cette carte est légale
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.turn=5;S.ts={};0`);
  const r=await h.add('Jandor\'s Ring','battlefield','p1');
  for(let i=0;i<2;i++)await h.add('Plains','battlefield','p1');
  const A=await h.add('Forest','library','p1');const B=await h.add('Island','library','p1');const C=await h.add('Swamp','library','p1');
  const hand=()=>h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`);
  const gy=()=>h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`);
  const go=(pickId)=>{h.js(`S.perms.find(p=>p.uid==='${r}').tapped=false;openCheck(null,null,'ability','${r}',0);pick.xs={'0':${JSON.stringify(pickId?[pickId]:[])}};render();0`);
    h.log(' payable :',h.js(`!!pick.valid`));if(h.js(`!!pick.valid`)){h.js(`doStack();0`);h.js(`resolveTop();0`);}else h.js(`pick=null;0`);};
  h.log('aucune pioche ce tour :');go(null);
  h.js(`drawP('p1',1);drawP('p1',1);0`);h.log('pioche 2 cartes, main',hand());
  const first=h.js(`Z('p1','hand')[0].id`),last=h.js(`Z('p1','hand')[1].id`);
  h.log('on tente la première carte piochée :');go(first);h.log(' main',hand(),'cimetière',gy());
  h.log('la dernière :');go(last);h.log(' main',hand(),'cimetière',gy());
};
