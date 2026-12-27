// Suspects oracle : cimetière, facultatifs, « jusqu'à un », valeur de mana totale
module.exports=async(W,h)=>{
  const res=(n,acts,ans,so='')=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const so={controller:'p1',srcUid:${so||'null'},name:c.name,text:c.oracle,params:{}};const m=runActions(${acts},so,compute(S).X,[],${ans},'x');render();return m.join(' ')`);
  h.js(`S.perms.length=0;Z('p1','library').length=0;Z('p1','hand').length=0;0`);
  // Scourge : coût alternatif depuis le cimetière seulement
  const s=await h.add('Scourge of Nel Toth','graveyard');
  h.log('scourge',h.js(`['graveyard','hand'].map(z=>z+':'+waysFor({card:locate('${s}').e.card,from:'${s}',fromZone:z,player:'p1'}).filter(x=>x.w.k==='alt').length).join(' ')`));
  // Crawling Barrens : la transformation est un choix
  const cb=await h.add('Crawling Barrens');
  for(const i of [1,0]){await res('Crawling Barrens','c.activations[0].actions',`{'ac:1':'${i}'}`,`'${cb}'`);h.log('barrens',h.js(`(()=>{const o=compute(S).X.objs['${cb}'];return o.types.join('/')+' '+(o.p??'')})()`));}
  // Ao : 3 + 2 dépasse 4
  for(const n of ['Grizzly Bears','Centaur Courser','Grizzly Bears'])await h.add(n,'library');
  const ids=h.js(`JSON.stringify(Z('p1','library').map(e=>e.id))`);
  h.log('ao',await res('Ao, the Dawn Sky','c.abilities[2].modes[0].actions',`{'g:0:p1':${ids}}`));
  // Elder Druid : « tu peux »
  const b=await h.add('Grizzly Bears');
  await h.jsa(`const c=await dbCard('Elder Druid');runActions(c.activations[0].actions,{controller:'p1',name:c.name,text:c.oracle,params:{}},compute(S).X,['${b}'],{'tu:0':'none'},'x');return 0`);
  h.log('druid engagé',h.js(`!!S.perms.find(p=>p.uid==='${b}').tapped`));
  h.log('jusqu\'à un',await h.jsa(`const o=[];for(const n of ['Dreamshackle Geist','Ertai Resurrected']){const c=await dbCard(n);const ab=c.abilities.find(a=>a.modes);const t={ab,controller:'p1',srcUid:null};o.push(chMn(t)+'/'+chN(t));}return o.join(' ')`));
};
