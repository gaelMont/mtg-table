// War Cadence : {X}{R}, ce tour-ci chaque bloqueur coûte {X} ; X=0 dispense aussi des exigences (509.1c, 509.1d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='attack';S.turn=3;S.combat=null;0`);
  const w=await h.add('War Cadence','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1'),d=await h.add('Grizzly Bears','battlefield','p2'),e=await h.add('Grizzly Bears','battlefield','p2');
  const act=x=>h.jsa(`const c=await dbCard('War Cadence');const so={kind:'ability',name:'War Cadence',controller:'p1',srcUid:'${w}',params:{X:${x}},text:'War Cadence'};runActions(c.activations[0].actions,so,compute(S).X,[]);return ''`);
  const tax=()=>h.js(`(()=>{const X=compute(S).X;blkSel={'${d}':'${a}','${e}':'${a}'};const t=JSON.stringify(blockTaxes(X).map(t=>t.pid+':'+t.gen));const r=blockRequirable(S.perms.find(p=>p.uid==='${d}'),'${a}',X);blkSel={};return t+' exigence '+r})()`);
  h.js(`atkSel={'${a}':'p2'};declareAttackers(true);0`);
  h.log('avant :',await tax());
  await act(0);h.log('X=0 :',await tax());
  await act(2);h.log('puis X=2 :',await tax());
  await act(1);h.log('puis X=1 (cumul) :',await tax());
};
