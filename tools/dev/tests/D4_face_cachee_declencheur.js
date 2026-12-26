// « Quand tu lances un sort de créature bleue » : un sort face cachée ne le déclenche pas (708.4)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts={drawn:{},spells:{}};0`);
  const r=await h.jsa(`const c=clone(await dbCard('Willbender'));const out=[];for(const card of [c,fdView(c)]){const ev={type:'cast',player:'p1',card,fromZone:'hand'};const src={uid:'zz',controller:'p1'};const X=compute(S).X;for(const [n,f] of [['créature',{types:['Creature']}],['bleue',{colors:['U']}],['incolore',{colorless:true}],['nommée',{name:'Willbender'}]])out.push(n+'='+trigMatches({event:'cast',who:'you',filter:f},ev,src,X));}return out.join(' ')`);
  h.log(r);
};
