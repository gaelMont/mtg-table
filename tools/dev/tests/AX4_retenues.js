// Carte retenue dont l'identifiant change à l'arrivée sur le champ de bataille : comptée une fois (400.7).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const essai=async(nom,acts,prep,affOf)=>{const id=await h.add('Grizzly Bears',prep,'p1');
    const r=h.js(`(()=>{const so={uid:'x',name:'essai',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'essai',kws:[]},srcUid:null,params:{},remembered:[],units:[]};const X=compute(S).X;const A={'g:t.0:p1':['${id}'],'z:t.0:p1':['${id}']};const v0=P_('p1').life;runActions([${acts},{do:'gainLife',who:'you',n:{remCount:1}}],so,X,${affOf?"['Z:"+id+"']":'[]'},A,'a:t');return P_('p1').life-v0;})()`);
    h.log(nom,'retenues :',r);};
  await essai('moveCard vers le champ',`{do:'moveCard',dest:'battlefield',remember:1}`,'graveyard',true);
  await essai('choix dans le cimetière',`{do:'chooseFromZone',from:['graveyard'],who:'you',filter:{},n:1,dest:'battlefield',remember:1}`,'graveyard');
  h.js(`for(const e of [...Z('p1','library')])takeCard(e.id);0`);
  await essai('dessus de bibliothèque',`{do:'dig',who:'you',n:1,take:99,dest:'battlefield',rest:'bottom',rememberPerm:1}`,'library');
};
