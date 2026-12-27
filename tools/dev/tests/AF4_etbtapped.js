// AF4 : toutes les cartes full « arrive engagé si / à moins que » jouées depuis la main, condition vraie puis fausse (614.1c, 614.12).
module.exports=async(W,h)=>{
  const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../../../www/db');const L=[];
  for(const f of fs.readdirSync(R).filter(f=>/^cards_.\.json$/.test(f)))for(const [n,c] of Object.entries(JSON.parse(fs.readFileSync(path.join(R,f))))){
    const m=(c.oracle||'').match(/[^\n]*enters(?: the battlefield)? tapped[^\n]*/);
    if(c.cov==='full'&&(c.types||[]).includes('Land')&&m&&/tapped (unless|if)|^If .*enters.*tapped|you may .*tapped/.test(m[0]))L.push([n,m[0].replace(n,'~').replace(/[Tt]his land/,'~')]);}
  L.sort();
  const W1={one:1,two:2,three:3,eight:8},COL={white:'W',blue:'U',black:'B',red:'R',green:'G'};
  const fake=(o)=>({name:'Témoin',types:['Land'],super:[],sub:[],colors:[],abilities:[],mv:0,...o});
  const spec=s=>{s=s.replace(/^(an?|other) /,'');if(s==='basic land')return fake({super:['Basic']});if(s==='planeswalker')return fake({types:['Planeswalker']});
    if(s==='legendary creature')return fake({types:['Creature'],super:['Legendary'],p:1,t:1});if(s==='legendary green creature')return fake({types:['Creature'],super:['Legendary'],colors:['G'],p:1,t:1});
    if(/permanent$/.test(s))return fake({colors:[COL[s.split(' ')[0]]]});if(s==='Equipment')return fake({types:['Artifact'],sub:['Equipment']});if(s==='Mount')return fake({types:['Creature'],sub:['Mount'],p:1,t:1});if(s==='Vehicle')return fake({types:['Artifact'],sub:['Vehicle']});
    return fake({sub:[s.replace(/s$/,'').replace(/^Plain$/,'Plains')]});};
  // état de départ : 2 joueurs, rien sur le champ de bataille
  const reset=(np=2)=>h.js(`S=fresh();while(S.players.length<${np})S.players.push({id:'p'+(S.players.length+1),name:'J'+(S.players.length+1),life:40,zones:{hand:[],library:[],graveyard:[],exile:[]}});pick=null;render();0`);
  const put=(c,pl,z='battlefield')=>h.js(z==='battlefield'?`addPerm(${JSON.stringify(c)},'${pl}');render();0`:`putCard('${pl}','${z}',${JSON.stringify(c)});render();0`);
  const lands=(n,o={},pl='p1')=>{for(let i=0;i<n;i++)put(fake(o),pl);};
  async function play(n,answerWith){const id=await h.add(n,'hand','p1');
    h.js(`openCheck(locate('${id}').e.card,'p1','land',null,null,'${id}');render();doStack();0`);
    let g=0;const seen=[];while(h.js(`!!pick&&pick.mode==='choice'`)&&g++<4){const q=h.js(`pick.qs[pick.i]`);const opts=(q.a||[]).map(x=>x[0]);seen.push(q.key);
      const v=q.key==='rv'?(answerWith?opts[0]:'_non'):q.key==='pv'?(answerWith?'y':'n'):opts[g%opts.length]||opts[0];h.js(`answer(${JSON.stringify(v)});0`);}
    const t=h.js(`(()=>{const p=S.perms.find(p=>p.card.name===${JSON.stringify(n)});return p?!!p.tapped:"absent"})()`);return{t,seen};}
  let ok=0;const bad=[];
  for(const [n,o] of L){const cases=[];let m;const s=o.split('. ')[0].replace(/\.$/,'');const C=(lbl,setup,exp,ans,np)=>cases.push({lbl,setup,exp,ans,np});
    if(m=s.match(/unless you control (two or fewer|two or more|three or more) (other )?(basic )?(\w+)$/)){const k=W1[m[1].split(' ')[0]],fewer=/fewer/.test(m[1]);
      const good=m[4]==='lands'?(m[3]?{super:['Basic']}:{}):{sub:spec(m[4]).sub};
      C('k',()=>lands(k,good),false);C('autre',()=>fewer?lands(k+1,good):(lands(k-1,good),lands(2,m[4]==='lands'&&!m[3]?{types:['Artifact']}:{})),true);}
    else if(m=s.match(/^If you control two or more other lands/)){C('1',()=>lands(1),false);C('2',()=>lands(2),true);}
    else if(m=s.match(/unless you control (an? .+)$/)){const alts=/permanent$/.test(m[1])?m[1].replace(/^an? | permanent$/g,'').split(/, or |, | or /).map(c=>c+' permanent'):m[1].split(/,? or |, /);for(const a of alts)C(a,()=>put(spec(a),'p1'),false);
      C('rien',()=>{lands(3);for(const a of alts)put(spec(a),'p2');},true);}
    else if(/unless a player has 13 or less life/.test(s)){C('13',()=>h.js(`P_('p2').life=13;0`),false);C('14',()=>h.js(`P_('p1').life=14;P_('p2').life=14;0`),true);}
    else if(/unless you have two or more opponents/.test(s)){C('2 adv',()=>{},false,0,3);C('1 adv',()=>{},true,0,2);}
    else if(/unless your opponents control eight or more lands/.test(s)){C('8',()=>{lands(4,{},'p2');lands(4,{},'p3');},false,0,3);C('7',()=>{lands(7,{},'p2');lands(5);},true,0,3);}
    else if(/unless it's your turn/.test(s)){C('mon tour',()=>{},false);C('tour adverse',()=>h.js(`S.active='p2';0`),true);}
    else if(/first, second, or third turn/.test(s)){C('tour 1',()=>{},false);C('4e tour',()=>h.js(`S.turn=7;S.turnOf={1:'p1',2:'p2',3:'p1',4:'p2',5:'p1',6:'p2',7:'p1'};0`),true);}
    else if(/starting player/.test(s)){C('a commencé',()=>h.js(`S.turnOf={1:'p1'};0`),true);C('n\'a pas commencé',()=>h.js(`S.turnOf={1:'p2'};S.turn=2;S.turnOf[2]='p1';0`),false);}
    else if(m=o.match(/you may reveal an? (.+?) card from your hand/)){for(const a of m[1].split(' or ')){C('révèle '+a,()=>put(spec(a),'p1','hand'),false,true);C('refuse '+a,()=>put(spec(a),'p1','hand'),true,false);}C('sans carte',()=>put(fake({}),'p1','hand'),true,true);}
    else if(/behold a Jace/.test(o)){const j=fake({types:['Planeswalker'],sub:['Jace'],loyalty:3});C('en main',()=>put(j,'p1','hand'),false,true);C('en jeu',()=>put(j,'p1'),false,true);C('refus',()=>put(j,'p1','hand'),true,false);C('rien',()=>{},true,true);}
    else if(/you may pay (\d) life/.test(o)){C('paie',()=>{},false,true);C('ne paie pas',()=>{},true,false);}
    else{bad.push(n+' : forme non testée');continue;}
    let fine=true;for(const c of cases){reset(c.np||2);c.setup();const r=await play(n,c.ans);if(r.t!==c.exp){fine=false;bad.push(`${n} [${c.lbl}] engagé=${r.t} attendu ${c.exp}`);}}
    if(fine)ok++;}
  h.log('cartes testées',L.length,'conformes',ok);bad.slice(0,30).forEach(x=>h.log(x));
};
