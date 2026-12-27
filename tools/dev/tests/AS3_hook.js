// Captain's Hook : se détacher d'un permanent le détruit (équiper ailleurs, départ du Crochet) ; rien si la créature est partie ou indestructible.
module.exports=async(W,h)=>{
  const hk=await h.add("Captain's Hook",'battlefield','p1');
  const ids=[];for(const n of ['Grizzly Bears','Runeclaw Bear','Darksteel Myr','Balduvian Bears'])ids.push(await h.add(n,'battlefield','p1'));
  const [a,b,c,d]=ids;
  const run=()=>h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  const st=()=>h.js(`S.perms.filter(p=>['${ids.join("','")}'].includes(p.uid)).map(p=>p.card.name).join(', ')+' | crochet '+(S.perms.some(p=>p.uid==='${hk}')?'en jeu':'parti')`);
  const equip=async t=>{h.js(`applyActions({uid:'t',name:'Équiper',controller:'p1',srcUid:'${hk}',units:[]},[{do:'attach'}],['${t}'],compute(S).X,{},[],'k')&&0`);await run();};
  const put=t=>h.js(`(()=>{const f=S.perms.find(p=>p.uid==='${hk}');const old=f.attachedTo;f.attachedTo='${t}';if(old)emit({type:'unattached',uid:'${hk}',from:old});})();0`);
  put(a);await run();
  h.log('porteur',h.js(`(()=>{const o=compute(S).X.objs['${a}'];return o.p+'/'+o.t+' '+o.sub.join()+' menace '+hasKw(o,'Menace')})()`));
  put(b);await run();h.log('déplacé',st());
  put(c);await run();h.log('déplacé vers indestructible',st());
  put(d);await run();h.log('quitte l\'indestructible',st());
  h.js(`removePerm('${d}','exile',compute(S).X);0`);await run();h.log('porteur exilé',st());
  const e=await h.add('Grizzly Bears','battlefield','p1');put(e);await run();ids.push(e);h.log('avant',st());
  h.js(`removePerm('${hk}','gy',compute(S).X);0`);await run();h.log('crochet détruit',st());
};
