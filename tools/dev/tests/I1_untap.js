// Famille « Threaten » : le permanent volé est dégagé, passe sous ton contrôle et a la célérité.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';pick=null;0`);
  const foe=async(n)=>{const u=await h.add(n,'battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${u}').tapped=true;0`);return u;};
  const etat=(u)=>h.js(`render();(()=>{const o=R.X.objs['${u}'],p=S.perms.find(x=>x.uid==='${u}');return o.name+' : '+o.controller+(p.tapped?' engagé':' dégagé')+(o.kws&&JSON.stringify(o.abilities).includes('Haste')||JSON.stringify(o.abilities).includes('Haste')?' célérité':'')})()`);
  const cast=async(n,sel,mode)=>{const c=await h.add(n,'hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');${mode===undefined?'':`pick.modeSel=[${mode}];`}pick.sel=${JSON.stringify(sel)};render();doStack();resolveTop();0`);};
  for(const n of ['Threaten','Act of Treason','Claim the Firstborn','Besmirch','Traitorous Instinct']){
    reset();const b=await foe('Grizzly Bears');await cast(n,{'0':[b]});h.log(n,'|',etat(b));}
  reset();let b=await foe('Grizzly Bears');const d=await foe('Colossal Dreadmaw');await cast('Mob Rule',{},1);h.log('Mob Rule (3 ou moins) |',etat(b),'|',etat(d));
  reset();b=await foe('Grizzly Bears');const z=await h.add('Zealous Conscripts','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${z}').card,'p1','cast',null,null,'${z}');render();doStack();resolveTop();pushPending();0`);
  if(h.js(`!!pick`))h.js(`pick.sel={'0':['${b}']};render();doStack();0`);
  h.js(`resolveTop();0`);h.log('Zealous Conscripts |',etat(b));
};
// Verbes manquants corrigés : « détruire » choisi par l'adversaire, gain de vie d'une capacité de mana, sacrifice différé.
const base=module.exports;
module.exports=async(W,h)=>{
  await base(W,h);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.active='p1';S.phase='main1';pick=null;0`);
  const vu=(u)=>h.js(`S.perms.some(p=>p.uid==='${u}')`)?'présent':'parti';
  for(const indes of [0,1]){reset();const b=await h.add(indes?'Darksteel Myr':'Grizzly Bears','battlefield','p2');const c=await h.add('Imperial Edict','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.sel={'0':['P:p2']};render();doStack();resolveTop();0`);
    h.log('Imperial Edict',indes?'(indestructible)':'','|',vu(b));}
  reset();const v=await h.add("Varchild's Crusader",'battlefield','p1');
  h.js(`openCheck(null,null,'ability','${v}',0);render();doStack();resolveTop();0`);
  h.js(`fireDelayed('end');pushPending();resolveTop();0`);h.log("Varchild's Crusader à l'étape de fin |",vu(v));
};
