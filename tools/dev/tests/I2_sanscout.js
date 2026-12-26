// Cartes sans coût de mana (202.1b, 118.6) : non lançables depuis la main sans coût alternatif ; suspension et cascade restent possibles.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';for(const p of S.players)for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;0`);
  const check=(id,zone)=>{h.js(`pick=null;openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');render();0`);return h.js(`pick?String(!!pick.valid)+' '+(document.querySelector('.verdict')?.textContent||'').slice(0,110):'refusé'`);};
  for(const n of ['Ancestral Vision','Living End','Restore Balance','Hypergenesis','Lotus Bloom','Wheel of Fate','Evermind','Asmoranomardicadaistinaculdacar','Ornithopter']){
    reset();for(const l of ['Island','Island','Swamp','Swamp','Forest','Forest','Plains','Mountain'])await h.add(l,'battlefield','p1');
    const c=await h.add(n,'hand','p1');h.log(n,'depuis la main :',check(c,'hand'));
    h.js(`pick=null;0`);
    if(h.js(`(locate('${c}').e.card.specials||[]).some(x=>x.k==='suspend')`)){
      h.js(`const e=locate('${c}').e;takeCard('${c}');putCard('p1','exile',e);e.suspendReady=true;0`);
      h.js(`pick=null;openCheck(locate('${c}').e.card,'p1','cast',null,null,'${c}');pick.way=gWays(pick.card).findIndex(w=>w.k==='suspend');render();0`);
      h.log('  suspension :',h.js(`String(!!pick.valid)+' '+(document.querySelector('.verdict')?.textContent||'').slice(0,110)`));}
    if(n!=='Ornithopter'&&n!=='Lotus Bloom'){reset();const d=await h.add(n,'exile','p1');
      h.js(`S.loop={kind:'cascade',pid:'p1',castable:['${d}'],castFree:true};0`);h.log('  cascade (gratuit) :',check(d,'exile'));}
  }
  // évasion accordée (Underworld Breach) : le coût d'évasion reprend le coût de mana, absent, donc impayable (118.6)
  reset();await h.add('Underworld Breach','battlefield','p1');for(const l of ['Swamp','Swamp','Swamp'])await h.add(l,'battlefield','p1');
  const g=await h.add('Living End','graveyard','p1');for(let i=0;i<3;i++)await h.add('Plains','graveyard','p1');
  h.js(`pick=null;openCheck(locate('${g}').e.card,'p1','cast',null,null,'${g}');pick.way=waysFor(pick).find(x=>x.w.k==='escape')?.i??-1;render();0`);
  h.log('évasion accordée à Living End :',h.js(`(document.querySelector('.verdict')?.textContent||'').slice(0,110)`));
    h.log('cartes de labo sans coût (hors terrains) :',h.js(`CARDS.filter(c=>sansCout(c)).map(c=>c.name).join(',')||'aucune'`));
};
