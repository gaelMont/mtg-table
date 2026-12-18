// Storm Entity : arrive avec un marqueur par AUTRE sort lancé ce tour-ci (le sort qui le fait entrer ne compte pas)
module.exports=async(W,h)=>{
  const id=await h.add('Storm Entity','hand','p1');
  const run=async (castL,cast)=>h.jsa(`const c=await dbCard('Storm Entity');return ((c)=>{S.ts.castL={p1:${JSON.stringify(castL)}};const p=addPerm(c,'p1',${cast?"{castBy:'p1',castFrom:'hand',castByYou:1,enteredTurn:S.turn,owner:'p1'}":"{enteredTurn:S.turn,owner:'p1'}"});const n=p.counters['+1/+1']||0;removePerm0(p.uid,'gy',compute(S).X);return n})(c)`);
  const sp=n=>Array.from({length:n},()=>({name:'X',types:['Instant'],sub:[],super:[],colors:[],mv:1}));
  h.log('lancé, seul sort',await run(sp(1),true));
  h.log('lancé, après 2 autres sorts',await run(sp(3),true));
  h.log('entré sans être lancé, 2 sorts',await run(sp(2),false));
};
