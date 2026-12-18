// Angel of Serenity : exile jusqu'à trois autres créatures (champ de bataille et cimetières), les rend dans la main de leur propriétaire quand il part.
module.exports=async(W,h)=>{
  const bf=await h.add('Grizzly Bears','battlefield','p2');
  const gy=await h.add('Llanowar Elves','graveyard','p1');
  const gy2=await h.add('Lightning Bolt','graveyard','p1');
  const gy3=await h.add('Hill Giant','graveyard','p2');
  const bf2=await h.add('Serra Angel','battlefield','p2');
  await h.jsa(`const c=await dbCard('Angel of Serenity');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});S.pending=[];S.stack=[];emit({type:'etb',uid:p.uid},compute(S).X);return 1`);
  const where=n=>h.js(`(()=>{const r=[];for(const p of S.players)for(const z of ['hand','graveyard','exile'])for(const e of Z(p.id,z))if(e.card.name==='${n}')r.push(p.id+':'+z);if(S.perms.some(q=>q.card.name==='${n}'))r.push('champ de bataille');return r.join(',')||'nulle part'})()`);
  const names=['Grizzly Bears','Llanowar Elves','Hill Giant','Serra Angel','Lightning Bolt'];
  const show=t=>{h.log(t);for(const n of names)h.log('  '+n,where(n));};
  const resolveAll=()=>{let g=0;while(h.js(`S.stack.length`)&&g++<6){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  h.js(`S.pending[0].sel=['${bf}','Z:${gy}','Z:${gy3}','${bf2}'];pushPending();0`);
  h.log('pile',h.js(`S.stack.map(t=>t.kind+':'+t.name+':'+((t.units||[])[0]?.targets||[]).length).join('|')`));
  resolveAll();show('après ETB');
  const angUid=h.js(`S.perms.find(p=>p.card.name==='Angel of Serenity').uid`);
  h.js(`removePerm('${angUid}','hand',compute(S).X);pushPending();0`);
  h.log('pile départ',h.js(`S.stack.map(t=>t.kind+':'+t.name).join('|')`));
  resolveAll();show('après départ de l\'Ange (renvoyé en main)');
  const F="{types:['Creature'],other:1,zoneOr:{zone:['graveyard'],filter:{types:['Creature']}}}";
  h.log('carte non créature du cimetière ciblable',h.js(`legalAny('Z:${gy2}',${F},{controller:'p1'},R.X).ok`));
  const gy4=await h.add('Runeclaw Bear','graveyard','p1');
  h.log('créature du cimetière ciblable',h.js(`legalAny('Z:${gy4}',${F},{controller:'p1'},R.X).ok`));
};
