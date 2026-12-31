(function(root){
function make(size,rng,presses){size=size||5;rng=rng||Math.random;presses=presses||8;
 let b=Array.from({length:size},()=>Array(size).fill(0));
 for(let k=0;k<presses;k++){b=press(b,Math.floor(rng()*size),Math.floor(rng()*size))}
 if(won(b))return make(size,rng,presses);return b}
function press(board,r,c){const n=board.length,b=board.map(row=>row.slice());
 [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;
  if(rr>=0&&rr<n&&cc>=0&&cc<n)b[rr][cc]^=1});return b}
function won(board){return board.every(row=>row.every(v=>v===0))}
function lit(board){return board.flat().reduce((a,v)=>a+v,0)}
function score(moves,seconds){return Math.max(50,1200-moves*15-seconds*3)}
const api={make,press,won,lit,score};
if(typeof module!=='undefined')module.exports=api;root.GridLogic=api
})(typeof window!=='undefined'?window:globalThis);
