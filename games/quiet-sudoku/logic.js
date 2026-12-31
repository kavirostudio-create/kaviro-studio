(function(root){
function shuffle(arr,rng){const d=arr.slice();
  for(let i=d.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));
    const t=d[i];d[i]=d[j];d[j]=t}return d}
function solution(rng){rng=rng||Math.random;
  const nums=shuffle([1,2,3,4,5,6],rng);
  const rows=shuffle([0,1],rng).flatMap(b=>shuffle([0,1,2],rng).map(r=>b*3+r));
  const cols=shuffle([0,1,2],rng).flatMap(b=>shuffle([0,1],rng).map(c=>b*2+c));
  return rows.map(r=>cols.map(c=>nums[(r*2+Math.floor(r/3)+c)%6]))}
function make(rng,blanks){rng=rng||Math.random;blanks=blanks||18;
  const sol=solution(rng),puzzle=sol.map(r=>r.slice());
  const cells=shuffle(Array.from({length:36},(_,i)=>i),rng);
  for(let i=0;i<blanks;i++){const k=cells[i];
    puzzle[Math.floor(k/6)][k%6]=0}
  return{puzzle:puzzle,solution:sol}}
function conflicts(board){const bad=new Set();
  const check=cells=>{const seen={};
    cells.forEach(([r,c])=>{const v=board[r][c];if(!v)return;
      if(seen[v]){bad.add(r+','+c);bad.add(seen[v])}
      else seen[v]=r+','+c})};
  for(let r=0;r<6;r++)check([0,1,2,3,4,5].map(c=>[r,c]));
  for(let c=0;c<6;c++)check([0,1,2,3,4,5].map(r=>[r,c]));
  for(let br=0;br<6;br+=3)for(let bc=0;bc<6;bc+=2){
    const cells=[];for(let r=0;r<3;r++)for(let c=0;c<2;c++)
      cells.push([br+r,bc+c]);check(cells)}
  return bad}
function solved(board){return board.every(row=>row.every(v=>v>=1&&v<=6))&&
  conflicts(board).size===0}
function filled(board){return board.flat().filter(v=>v).length}
const api={shuffle,solution,make,conflicts,solved,filled};
if(typeof module!=='undefined')module.exports=api;root.SudokuLogic=api
})(typeof window!=='undefined'?window:globalThis);
