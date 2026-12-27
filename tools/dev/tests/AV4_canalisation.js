// Canalisation NEO : « coûte {1} de moins pour chaque créature légendaire » (602.2b, 601.2f) ; Takenuma meule et récupère.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.mpool={};pick=null;toast='';S.active='p1';S.phase='main1';for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];render();0`);
  for(const n of ['Otawara, Soaring City','Eiganjo, Seat of the Empire','Takenuma, Abandoned Mire','Sokenzan, Crucible of Defiance']){
    const out=[];
    for(const leg of [0,1,2]){reset();
      for(let i=0;i<leg;i++)await h.add(['Isamaru, Hound of Konda','Thalia, Guardian of Thraben'][i]);
      await h.add('Isamaru, Hound of Konda','battlefield','p2');
      const id=await h.add(n,'hand');
      out.push(h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','zact',null,0,'${id}');const c=costOf(pick);pick=null;JSON.stringify(c.str??c)`));}
    h.log(n.split(',')[0],out.join(' '));
  }
};
