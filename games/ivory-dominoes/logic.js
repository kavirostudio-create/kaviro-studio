(function(root){
function deck(){const d=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)d.push([a,b]);return d}
function shuffle(d,rng){rng=rng||Math.random;d=d.slice();
 for(let i=d.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
function make(rng){const d=shuffle(deck(),rng);
 return{hand:d.slice(0,7),ai:d.slice(7,14),boneyard:d.slice(14),chain:[],passes:0,over:false,winner:null,msg:''}}
function ends(s){return s.chain.length?[s.chain[0][0],s.chain[s.chain.length-1][1]]:null}
function can(tile,s){const e=ends(s);return !e||tile.includes(e[0])||tile.includes(e[1])}
function playable(hand,s){return hand.map((t,i)=>can(t,s)?i:-1).filter(i=>i>=0)}
function pips(hand){return hand.reduce((n,t)=>n+t[0]+t[1],0)}
function finish(s){if(!s.hand.length){s.over=true;s.winner='you'}
 else if(!s.ai.length){s.over=true;s.winner='ai'}
 else if(s.passes>=2&&!s.boneyard.length){s.over=true;
  s.winner=pips(s.hand)<pips(s.ai)?'you':pips(s.hand)>pips(s.ai)?'ai':'draw'}return s}
function place(s,who,index,end){const hand=who==='you'?s.hand:s.ai,tile=hand[index];
 if(!tile||s.over)return false;const e=ends(s);
 if(!e){hand.splice(index,1);s.chain.push(tile.slice())}
 else if(end==='left'){if(!tile.includes(e[0]))return false;hand.splice(index,1);
  s.chain.unshift(tile[1]===e[0]?tile.slice():[tile[1],tile[0]])}
 else{if(!tile.includes(e[1]))return false;hand.splice(index,1);
  s.chain.push(tile[0]===e[1]?tile.slice():[tile[1],tile[0]])}
 s.passes=0;finish(s);return true}
function draw(s,who){if(!s.boneyard.length)return null;
 const t=s.boneyard.pop();(who==='you'?s.hand:s.ai).push(t);return t}
function aiTurn(s){if(s.over)return s;let guard=0;
 while(!playable(s.ai,s).length&&s.boneyard.length&&guard++<20)draw(s,'ai');
 const opts=playable(s.ai,s);
 if(!opts.length){s.passes++;s.msg='House passes.';return finish(s)}
 // shed the heaviest tile first
 opts.sort((a,b)=>pips([s.ai[b]])-pips([s.ai[a]]));
 const i=opts[0],e=ends(s),tile=s.ai[i];
 const end=!e?'right':tile.includes(e[1])?'right':'left';
 place(s,'ai',i,end);s.msg='House played ['+tile.join('|')+'].';return s}
const api={deck,shuffle,make,ends,can,playable,pips,place,draw,aiTurn,finish};
if(typeof module!=='undefined')module.exports=api;root.DominoLogic=api
})(typeof window!=='undefined'?window:globalThis);
