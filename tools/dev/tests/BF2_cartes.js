module.exports=async(W,h)=>{
const J=c=>h.js(c);
const clean=()=>J("S.perms=[];for(const p of S.players){p.zones=p.zones;for(const z of ['hand','graveyard','exile'])Z(p.id,z).length=0;}render()");
let SP='{}';const cast=async(n,ans)=>{const q=[];const r=await h.jsa(`const so={uid:'x'+(S.nextId++),name:${JSON.stringify(n)},controller:S.players[0].id,colors:[],types:['Sorcery'],kws:[],params:{}};const A=${JSON.stringify(ans)};const X=compute(S).X;try{return runActions(${JSON.stringify(JSON.parse(SP)[n]||[])},so,X,[],A,'t').join(' | ')}catch(e){return e.__need?'QUESTION '+e.__need.key.replace(/P\d/,'P')+' : '+e.__need.q:'ERR '+e.message}`);return r;};
const P=J('S.players.map(p=>p.id)');
/* Catapult */
await h.add('Whirling Catapult','battlefield',P[0]);await h.add('Wind Drake','battlefield',P[1]);await h.add('Grizzly Bears','battlefield',P[1]);
const A=JSON.parse(J("JSON.stringify(S.perms.find(p=>p.card.name==='Whirling Catapult').card.activations[0])"));
h.log('catapulte coût',A.mana,JSON.stringify(A.extra));
h.log(await cast2());
async function cast2(){return await h.jsa(`const c=S.perms.find(p=>p.card.name==='Whirling Catapult');const life=S.players.map(p=>p.life);const so={uid:'y',srcUid:c.uid,name:c.card.name,controller:c.controller,colors:[],types:['Artifact'],kws:[],params:{}};runActions(c.card.activations[0].actions,so,compute(S).X,[],{},'t');render();return 'PV '+life+' -> '+S.players.map(p=>p.life)+' ; vol blessé '+S.perms.filter(p=>p.damage>0).map(p=>p.card.name)+' ; restants '+S.perms.map(p=>p.card.name)`);}
/* Whims */
await h.add('Whims of the Fates','graveyard',P[0]);await h.add('Wheel of Potential','graveyard',P[0]);await h.jsa("await dbCard('Whims of the Fates');return 1").catch(()=>{});
SP=J("JSON.stringify(Object.fromEntries(Z(S.players[0].id,'graveyard').map(e=>[e.card.name,e.card.spell.actions])))");
clean();
const a=await h.add('Grizzly Bears','battlefield',P[0]),b=await h.add('Wind Drake','battlefield',P[0]),c=await h.add('Sol Ring','battlefield',P[1]);
h.js("Math._r=Math.random");
const ans={[`pl:0:${P[0]}:1`]:[a],[`pl:0:${P[0]}:2`]:[b],[`pl:0:${P[1]}:1`]:[c],[`pl:0:${P[1]}:2`]:[]};
for(const pid of P.slice(2)){ans[`pl:0:${pid}:1`]=[];ans[`pl:0:${pid}:2`]=[];}
h.log('sans réponse :',await cast('Whims of the Fates',{}));
J('Math.random=()=>0');
h.log(await cast('Whims of the Fates',ans));
h.log('champ',J("S.perms.map(p=>p.card.name).join()"));
J('Math.random=Math._r');
/* Wheel */
for(const n of [2,8]){
clean();J("S.players[0].energy="+(n===8?5:0));
for(let i=0;i<20;i++){await h.add('Forest','library',P[0]);await h.add('Island','library',P[1]);}
await h.add('Grizzly Bears','hand',P[0]);await h.add('Sol Ring','hand',P[1]);
const w={'cp:1':String(n)};for(const pid of P)w[`eh:3:${pid}`]=pid===P[1]&&n===2?'no':'yes';
h.log(await cast('Wheel of Potential',w));
h.log('énergie',J('S.players[0].energy'),'mains',J("S.players.slice(0,2).map(p=>Z(p.id,'hand').length).join()"),'exil',J("S.players.slice(0,2).map(p=>Z(p.id,'exile').length).join()"));
h.log('jouable',J("Z(S.players[0].id,'exile').map(e=>!!permission(e.card,e.id,'exile',S.players[0].id)).join()"),'adverse',J("Z(S.players[1].id,'exile').map(e=>!!permission(e.card,e.id,'exile',S.players[0].id)).join()"));
J("S.emblems=[];render()");
}
};
