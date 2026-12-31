(function(root){
function slideRow(row){const vals=row.filter(v=>v!==0);const out=[];let gained=0;
  for(let i=0;i<vals.length;i++){
    if(vals[i]===vals[i+1]){out.push(vals[i]*2);gained+=vals[i]*2;i++}
    else out.push(vals[i])}
  while(out.length<row.length)out.push(0);
  return{row:out,gained}}
function transpose(b){return b[0].map((_,c)=>b.map(row=>row[c]))}
function move(board,dir){let b=board.map(r=>r.slice()),gained=0;
  const flip=rows=>rows.map(r=>r.slice().reverse());
  if(dir==='up'||dir==='down')b=transpose(b);
  if(dir==='right'||dir==='down')b=flip(b);
  b=b.map(row=>{const r=slideRow(row);gained+=r.gained;return r.row});
  if(dir==='right'||dir==='down')b=flip(b);
  if(dir==='up'||dir==='down')b=transpose(b);
  const changed=JSON.stringify(b)!==JSON.stringify(board);
  return{board:b,gained,changed}}
function emptyCells(board){const out=[];
  board.forEach((row,r)=>row.forEach((v,c)=>{if(!v)out.push({r,c})}));
  return out}
function spawn(board,rng){rng=rng||Math.random;const cells=emptyCells(board);
  if(!cells.length)return board;
  const cell=cells[Math.floor(rng()*cells.length)];
  const b=board.map(r=>r.slice());b[cell.r][cell.c]=rng()<0.9?2:4;return b}
function canMove(board){if(emptyCells(board).length)return true;
  return['left','right','up','down'].some(d=>move(board,d).changed)}
function maxTile(board){return Math.max.apply(null,board.flat())}
const api={slideRow,move,spawn,canMove,maxTile,emptyCells};
if(typeof module!=='undefined')module.exports=api;root.MergeLogic=api
})(typeof window!=='undefined'?window:globalThis);
