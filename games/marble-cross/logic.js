(function(root){
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winner(b){for(const[a,c,d]of LINES)if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];
 return b.every(v=>v)?'draw':null}
function moves(b){const out=[];b.forEach((v,i)=>{if(!v)out.push(i)});return out}
function minimax(b,turn){const w=winner(b);
 if(w==='O')return{score:10};if(w==='X')return{score:-10};if(w==='draw')return{score:0};
 let best=turn==='O'?{score:-99}:{score:99};
 for(const i of moves(b)){b[i]=turn;const r=minimax(b,turn==='O'?'X':'O');b[i]='';
  r.move=i;
  if(turn==='O'?r.score>best.score:r.score<best.score)best=r}
 return best}
function aiMove(b,rng){rng=rng||Math.random;
 if(rng()<0.18){const m=moves(b);return m[Math.floor(rng()*m.length)]}
 return minimax(b.slice(),'O').move}
const api={LINES,winner,moves,minimax,aiMove};
if(typeof module!=='undefined')module.exports=api;root.CrossLogic=api
})(typeof window!=='undefined'?window:globalThis);
