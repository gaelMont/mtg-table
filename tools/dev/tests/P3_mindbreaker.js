module.exports=async(W,h)=>{
 const t=await h.add('Terisian Mindbreaker','battlefield','p1');
 h.js(`Z('p1','library').length=0;Z('p2','library').length=0;0`);
 for(let i=0;i<7;i++)await h.add('Forest','library','p2');
 for(let i=0;i<4;i++)await h.add('Island','library','p1');
 h.js(`S.active='p1';emit({type:'attacks',uid:'${t}',player:'p2',defender:'p2'},compute(S).X);pushPending();let g=0;while(S.stack.length&&g++<3)resolveTop();0`);
 h.log('p2 bibli',h.js(`Z('p2','library').length`),'cimetière',h.js(`Z('p2','graveyard').length`),'; p1 bibli',h.js(`Z('p1','library').length`));
};
