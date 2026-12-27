// Zurgo and Ojutai : un déclenchement par joueur ou bataille blessé par des Dragons ; renvoi facultatif d'un de ces Dragons
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.combat=null;pick=null;S.active='p1';S.phase='damage';render();0`);
  clr();
  const z=await h.add('Zurgo and Ojutai','battlefield','p1');const d=await h.add('Shivan Dragon','battlefield','p1');const o=await h.add('Shivan Dragon','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p1');
  const n=(tgt,srcs,combat=true)=>h.js(`S.pending=[];emit({type:'damagedOnce',target:'${tgt}',toPlayer:${tgt.startsWith('P:')?`'${tgt.slice(2)}'`:'null'},sources:${JSON.stringify(srcs)},combat:${combat},n:4});S.pending.length`);
  h.log('joueur par Dragon',n('P:p2',[d]));h.log('joueur par ours',n('P:p2',[g]));h.log('hors combat',n('P:p2',[d],false));
  const b=await h.add('Invasion of Zendikar','battlefield','p1');
  h.log('bataille',n(b,[d]));h.log('créature',n(g,[d]));
  const act=`(await dbCard('Zurgo and Ojutai')).abilities.find(a=>a.kind==='triggered').do`;
  const r=await h.jsa(`const so={name:'Z',controller:'p1',params:{},srcUid:'${z}',ev:{type:'damagedOnce',sources:['${d}','${g}']}};const X=compute(S).X;const A={};for(let i=0;i<4;i++){try{runActions(${act}.slice(1),so,X,[],A,'t');break;}catch(e){const q=e.__need||e;if(!q.opts)throw e;h_=q.opts.map(x=>x[1]).join('/');A[q.key]=[q.opts[0][0]];}}render();return (typeof h_==='string'?h_:'')+' | sur le champ de bataille '+S.perms.filter(p=>p.card.name==='Shivan Dragon').length;`);
  h.log('choix',r);
};
