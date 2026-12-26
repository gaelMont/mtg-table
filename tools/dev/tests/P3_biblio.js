module.exports=async(W,h)=>{
 const L=await h.add('The Biblioplex');
 const can=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${L}');const act=p.card.activations[0];S.active='p1';S.phase='main1';S.stack=[];pick={mode:'ability',card:p.card,player:'p1',srcUid:p.uid,act};const t=timing(p.card,'p1','ability',act,p.uid);pick=null;return t.ok?'autorisé':'interdit'})()`);
 const run=(yes)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${L}');const act=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:act.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(act,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();let n=0;const q_=[],Y=${yes};while(pick&&n++<5){const q=pick.qs[pick.i];q_.push(q.opts.length);answer(Y.shift()?q.opts.slice(0,1).map(o=>o[0]):[]);}return q_.length})()`);
 const z=()=>['hand','library','graveyard'].map(k=>k+'='+h.js(`Z('p1','${k}').map(e=>e.card.name).join(',')`)).join(' ; ');
 const set=async(top)=>{h.js(`for(const k of ['hand','library','graveyard'])Z('p1',k).length=0;pick=null;0`);await h.add(top,'library','p1');};
 await set('Lightning Bolt');h.log('0 carte :',can());
 await h.add('Forest','hand','p1');h.log('1 carte :',can());
 for(let i=0;i<6;i++)await h.add('Forest','hand','p1');h.log('7 cartes :',can());
 for(const [top,ans] of [['Lightning Bolt','[true]'],['Lightning Bolt','[false,true]'],['Lightning Bolt','[false,false]'],['Grizzly Bears','[true]']]){await set(top);const n=run(ans);h.log(top,ans,'questions',n,':',z());}
};
