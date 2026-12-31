(function(root){
function make(rows,cols,mines,rng,safe){rng=rng||Math.random;
  const board=Array.from({length:rows},()=>Array.from({length:cols},
    ()=>({mine:false,n:0,open:false,flag:false})));
  let placed=0,guard=0;
  while(placed<mines&&guard++<10000){const r=Math.floor(rng()*rows),c=Math.floor(rng()*cols);
    if(board[r][c].mine)continue;
    if(safe&&Math.abs(r-safe.r)<=1&&Math.abs(c-safe.c)<=1)continue;
    board[r][c].mine=true;placed++}
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)board[r][c].n=neighbors(board,r,c)
    .filter(p=>board[p.r][p.c].mine).length;
  return board}
function neighbors(board,r,c){const out=[];
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;
    const nr=r+dr,nc=c+dc;
    if(nr>=0&&nc>=0&&nr<board.length&&nc<board[0].length)out.push({r:nr,c:nc})}
  return out}
function reveal(board,r,c){const cell=board[r][c];
  if(cell.open||cell.flag)return{hit:false,opened:0};
  cell.open=true;
  if(cell.mine)return{hit:true,opened:1};
  let opened=1;
  if(cell.n===0)for(const p of neighbors(board,r,c))opened+=reveal(board,p.r,p.c).opened;
  return{hit:false,opened}}
function won(board){return board.every(row=>row.every(cell=>cell.mine||cell.open))}
function mineCount(board){return board.flat().filter(cell=>cell.mine).length}
const api={make,neighbors,reveal,won,mineCount};
if(typeof module!=='undefined')module.exports=api;root.PebbleLogic=api
})(typeof window!=='undefined'?window:globalThis);
