(function(root){
const ROWS=6,COLS=7;
function empty(){return Array.from({length:ROWS},()=>Array(COLS).fill(0))}
function drop(board,col,player){const b=board.map(r=>r.slice());
for(let r=ROWS-1;r>=0;r--){if(!b[r][col]){b[r][col]=player;return{board:b,row:r}}}
return null}
function winner(board){const dirs=[[0,1],[1,0],[1,1],[1,-1]];
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=board[r][c];if(!p)continue;
for(const[dr,dc]of dirs){let ok=true;for(let k=1;k<4;k++){const rr=r+dr*k,cc=c+dc*k;
if(rr<0||rr>=ROWS||cc<0||cc>=COLS||board[rr][cc]!==p){ok=false;break}}
if(ok)return p}}return 0}
function legal(board){const out=[];for(let c=0;c<COLS;c++)if(!board[0][c])out.push(c);return out}
function aiMove(board){const cols=legal(board);if(!cols.length)return -1;
// win, then block, then center preference
for(const p of[2,1])for(const c of cols){const d=drop(board,c,p);if(d&&winner(d.board)===p)return c}
const order=[3,2,4,1,5,0,6];for(const c of order)if(cols.includes(c))return c;return cols[0]}
const api={ROWS,COLS,empty,drop,winner,legal,aiMove};if(typeof module!=='undefined')module.exports=api;root.FourLogic=api})(typeof window!=='undefined'?window:globalThis);
