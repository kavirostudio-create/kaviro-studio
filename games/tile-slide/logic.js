(function(root){
function solvedBoard(){return[1,2,3,4,5,6,7,8,0]}
function neighbors(i){const r=Math.floor(i/3),c=i%3,out=[];
 if(r>0)out.push(i-3);if(r<2)out.push(i+3);if(c>0)out.push(i-1);if(c<2)out.push(i+1);return out}
function canMove(board,i){return neighbors(board.indexOf(0)).includes(i)}
function move(board,i){if(!canMove(board,i))return board.slice();const b=board.slice(),z=b.indexOf(0);
 const t=b[z];b[z]=b[i];b[i]=t;return b}
function shuffle(rng,moves){rng=rng||Math.random;moves=moves||90;let b=solvedBoard(),prev=-1;
 for(let k=0;k<moves;k++){const opts=neighbors(b.indexOf(0)).filter(i=>i!==prev);
  const pick=opts[Math.floor(rng()*opts.length)];prev=b.indexOf(0);b=move(b,pick)}
 if(won(b))return shuffle(rng,moves);return b}
function won(board){return board.every((v,i)=>v===solvedBoard()[i])}
function score(moves,seconds){return Math.max(50,1500-moves*8-seconds*4)}
const api={solvedBoard,neighbors,canMove,move,shuffle,won,score};
if(typeof module!=='undefined')module.exports=api;root.SlideLogic=api
})(typeof window!=='undefined'?window:globalThis);
