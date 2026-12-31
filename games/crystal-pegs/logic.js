(function(root){
function valid(r,c){return r>=0&&r<7&&c>=0&&c<7&&
 !((r<2||r>4)&&(c<2||c>4))}
function make(){const b=[];
 for(let r=0;r<7;r++){b.push([]);for(let c=0;c<7;c++)
  b[r].push(!valid(r,c)?-1:(r===3&&c===3?0:1))}return b}
const DIRS=[[-1,0],[1,0],[0,-1],[0,1]];
function movesFrom(b,r,c){const out=[];if(!valid(r,c)||b[r][c]!==1)return out;
 for(const[dr,dc]of DIRS){const mr=r+dr,mc=c+dc,tr=r+2*dr,tc=c+2*dc;
  if(valid(tr,tc)&&b[mr][mc]===1&&b[tr][tc]===0)out.push({from:[r,c],over:[mr,mc],to:[tr,tc]})}
 return out}
function moves(b){const out=[];
 for(let r=0;r<7;r++)for(let c=0;c<7;c++)out.push(...movesFrom(b,r,c));return out}
function apply(b,m){const n=b.map(row=>row.slice());
 n[m.from[0]][m.from[1]]=0;n[m.over[0]][m.over[1]]=0;n[m.to[0]][m.to[1]]=1;return n}
function remaining(b){return b.flat().filter(v=>v===1).length}
function over(b){return moves(b).length===0}
function rating(b){const n=remaining(b);
 return n===1?'Crystal master — one peg left!':n<=3?'Brilliant — '+n+' pegs left.':
 n<=6?'Sharp — '+n+' pegs left.':'No moves — '+n+' pegs left. Try another line.'}
const api={valid,make,movesFrom,moves,apply,remaining,over,rating};
if(typeof module!=='undefined')module.exports=api;root.PegLogic=api
})(typeof window!=='undefined'?window:globalThis);
