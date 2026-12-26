// Urborg Lhurgoyf : en arrivant, meule trois cartes par kick (614.1c)
module.exports=async(W,h)=>{
  for(const [label,sel] of [['sans kick',[]],['un kick',[0]],['deux kicks',[0,1]]]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';Z('p1','graveyard').length=0;Z('p1','hand').length=0;Z('p1','library').length=0;render();0`);
    for(let i=0;i<8;i++)await h.add('Grizzly Bears','library','p1');
    const id=await h.add('Urborg Lhurgoyf','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');pick.optSel=${JSON.stringify(sel)};render();doStack();resolveTop();render();0`);
    h.log(label,':',h.js(`(()=>{const p=S.perms[0];if(!p)return 'mort';const o=compute(S).X.objs[p.uid];return 'cimetière '+Z('p1','graveyard').length+', '+o.p+'/'+o.t})()`));}
};
