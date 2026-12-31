(function(root){
// Maze via recursive backtracker on odd grid. 1=wall 0=path
function make(size,rng){rng=rng||Math.random;const n=size%2?size:size+1;
const g=Array.from({length:n},()=>Array(n).fill(1));const stack=[[1,1]];g[1][1]=0;
while(stack.length){const[r,c]=stack[stack.length-1];const opts=[];
for(const[dr,dc]of[[-2,0],[2,0],[0,-2],[0,2]]){const rr=r+dr,cc=c+dc;
if(rr>0&&rr<n-1&&cc>0&&cc<n-1&&g[rr][cc]===1)opts.push([rr,cc,dr,dc])}
if(!opts.length){stack.pop();continue}
const[rr,cc,dr,dc]=opts[Math.floor(rng()*opts.length)];
g[r+dr/2][c+dc/2]=0;g[rr][cc]=0;stack.push([rr,cc])}
return g}
function canMove(g,r,c){return r>=0&&c>=0&&r<g.length&&c<g[0].length&&g[r][c]===0}
function move(g,pos,dr,dc){return canMove(g,pos.r+dr,pos.c+dc)?{r:pos.r+dr,c:pos.c+dc}:pos}
function solved(g,pos){return pos.r===g.length-2&&pos.c===g[0].length-2}
const api={make,canMove,move,solved};if(typeof module!=='undefined')module.exports=api;root.MazeLogic=api})(typeof window!=='undefined'?window:globalThis);
