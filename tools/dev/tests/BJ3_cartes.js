module.exports=async(W,h)=>{
h.js(`S.perms=[];S.stack=[];S.pending=[];for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
// Urabrask : pioche adverse remplacée par un exil jouable
await h.add('Urabrask, Heretic Praetor','battlefield','p1');
for(const n of ['Lightning Bolt','Grizzly Bears','Forest'])await h.add(n,'library','p2');
h.log(h.js(`S.active='p2';S.turn++;enterStep('upkeep');let g=0;while((S.pending.length||S.stack.length)&&g++<6){if(S.pending.length)pushPending();if(S.stack.length)resolveTop();}const h0=Z('p2','hand').length;drawP('p2',1);const e=Z('p2','exile');const c=e[e.length-1];const a=!!(c&&permission(c.card,c.id,'exile','p2')),b=!!(c&&permission(c.card,c.id,'exile','p1'));drawP('p2',1);'main +'+(Z('p2','hand').length-h0)+' exil '+e.length+' p2 peut jouer '+a+' p1 '+b`));
// Urza chapitre III : deux capacités de loyauté par tour
h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
const u=await h.add('Urza Assembles the Titans','battlefield','p1');
const t=await h.add('Ajani, Mentor of Heroes','battlefield','p1');
h.log(h.js(`const p=S.perms.find(x=>x.uid==='${u}');const w=S.perms.find(x=>x.uid==='${t}');S.stack=[];S.pending=[{uid:'t9',srcUid:p.uid,src:p,srcName:p.card.name,controller:'p1',ab:p.card.abilities.find(a=>a.on&&a.on.n===3),ev:{}}];pushPending();resolveTop();render();pwMark(w);const a=pwBlocked(w);pwMark(w);const b=pwBlocked(w);'après 1 : bloqué '+a+', après 2 : bloqué '+b`));
// Urgent Necropsy : X = VM totale des cibles
h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
const bear=await h.add('Grizzly Bears','battlefield','p2'),ring=await h.add('Sol Ring','battlefield','p2');
const n=await h.add('Urgent Necropsy','hand','p1');
const g=await h.add('Grizzly Bears','graveyard','p1'),g2=await h.add('Sol Ring','graveyard','p1');
h.log(h.js(`const l=locate('${n}');openCheck(l.e.card,'p1','cast',null,null,'${n}');pick.sel={0:['${ring}'],1:['${bear}']};const X=R.X,ex=xCosts(pick)[0];const a=xCheck(ex,0,pick,X);pick.xs={0:['${g}']};const b=xCheck(ex,0,pick,X);pick.xs={0:['${g}','${g2}']};const c=xCheck(ex,0,pick,X);'N='+xN(ex,pick)+' rien '+a.ok+' 2 '+b.ok+' 3 '+c.ok`));
h.log(h.js(`pick.force=true;render();const v=pick.valid;doStack();const n=S.stack.length;if(n)resolveTop();'pile '+n+' champ '+S.perms.map(p=>p.card.name).join(',')+' | exil p1 '+Z('p1','exile').map(e=>e.card.name).sort().join(',')+' | cim p2 '+Z('p2','graveyard').map(e=>e.card.name).sort().join(',')`));
// Urza chapitres I et II
h.js(`S.perms=[];S.stack=[];S.pending=[];for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
const u2=await h.add('Urza Assembles the Titans','battlefield','p1');
await h.add('Ajani, Mentor of Heroes','library','p1');
h.log(h.js(`const p=S.perms.find(x=>x.uid==='${u2}');const A={};const run=k=>{S.stack=[];S.pending=[{uid:'t'+k,srcUid:p.uid,src:p,srcName:p.card.name,controller:'p1',ab:p.card.abilities.find(a=>a.on&&a.on.n===k),ev:{}}];pushPending();resolveTop();let g=0;while(pick&&g++<5){const q=pick.qs[pick.i];const o=q.opts||q.a||[];answer(q.opts?q.opts.slice(0,q.pickMin===0&&/dessous/.test(q.q)?0:1).map(x=>x[0]):(o[0]?o[0][0]:'yes'));}};run(1);const m=Z('p1','hand').map(e=>e.card.name).join(',');run(2);'I main '+m+' | II champ '+S.perms.map(x=>x.card.name).join(',')`));
};
