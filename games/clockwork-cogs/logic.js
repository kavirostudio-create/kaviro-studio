(function(root){
function turn(b,r,c,dir){const n=b.map(x=>x.slice());const size=b.length;
 [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc],i)=>{const rr=r+dr,cc=c+dc;
  if(rr>=0&&rr<size&&cc>=0&&cc<size)n[rr][cc]=(n[rr][cc]+(i===0?dir:-dir)+4)%4});return n}
function make(size,rng,turns){size=size||4;rng=rng||Math.random;turns=turns||7;
 let b=Array.from({length:size},()=>Array(size).fill(0));
 for(let k=0;k<turns;k++)b=turn(b,Math.floor(rng()*size),Math.floor(rng()*size),1);
 if(solved(b))return make(size,rng,turns);return b}
function solved(b){return b.every(r=>r.every(v=>v===0))}
function aligned(b){return b.flat().filter(v=>v===0).length}
function score(moves,seconds){return Math.max(50,1500-moves*20-seconds*3)}
const api={make,turn,solved,aligned,score};
if(typeof module!=='undefined')module.exports=api;root.CogsLogic=api
})(typeof window!=='undefined'?window:globalThis);
