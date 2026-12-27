// Suspects : « sauf s'il défausse », « vous pouvez » et « jusqu'à » (701.9, 608.2d).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));0`);
  const drive=rep=>{let n=0;while(n++<6&&h.js(`!!(pick&&pick.qs)`)){const o=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));h.js(`answer(${JSON.stringify(rep(o))})`);}};
  const zones=()=>h.js(`['hand','graveyard'].map(z=>z+' '+Z('p1',z).map(e=>e.card.name).sort().join(',')).join(' | ')`);
  const cast=async(nom,tg)=>{const id=await h.add(nom,'hand','p1');h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');${tg?`pick.sel={0:['${tg}']};`:''}render();pick.valid=false;doStack();resolveTop();0`);};
  reset();for(const n of ['Sol Ring','Grizzly Bears','Memnite'])await h.add(n,'hand','p1');
  await cast('Wrench Mind','P:p1');let q1;drive(o=>{q1??=o.opts?o.opts.map(x=>x[1]).join(' / '):o.a.map(x=>x[1]).join(' / ');return o.opts?[o.opts[0][0]]:o.a[o.a.length-1][0];});
  h.log('Wrench Mind :',q1,'->',zones());
  const vide=o=>o.opts?[]:o.a[o.a.length-1][0];
  reset();for(const n of ['Grizzly Bears','Forest','Memnite','Island'])await h.add(n,'library','p1');
  const v=await h.add('Vessel of Nascency','battlefield','p1');
  h.js(`openCheck(null,null,'ability','${v}',0);render();pick.valid=false;doStack();resolveTop();0`);drive(vide);
  h.log('Vessel, rien pris :',zones());
  for(const [nom,zone,cartes] of [['Ashcoat of the Shadow Swarm','graveyard',['Typhoid Rats','Typhoid Rats']],['Bonny Pall, Clearcutter','graveyard',['Forest']]]){
    reset();for(const c of cartes)await h.add(c,zone,'p1');for(let i=0;i<6;i++)await h.add('Swamp','library','p1');
    const p=await h.add(nom,'battlefield','p1');
    h.js(`S.pending=[];const c=S.perms.find(x=>x.uid==='${p}').card;const ab=c.abilities.find(a=>a.kind==='triggered'&&JSON.stringify(a.do||[]).includes('chooseFromZone'));S.stack=[{uid:'s1',kind:'trigger',name:'t',controller:'p1',srcUid:'${p}',src:{name:c.name,controller:'p1',colors:[],types:[],sub:[],kws:[]},params:{},ev:{},units:[{label:'',targets:[],parts:[],duration:'eot',actions:ab.do}]}];resolveTop();0`);
    let min=[];drive(o=>{if(o.opts){min.push(o.pickMin);return [];}return o.a[0][0];});
    h.log(nom,': minimum à choisir',min.join(','));
  }
  reset();const c=await h.add('Circle of the Land Druid','battlefield','p1');
  h.log('Circle, meule facultative :',h.js(`!!S.perms.find(x=>x.uid==='${c}').card.abilities.find(a=>a.on?.event==='etb').may`));
};
