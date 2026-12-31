(function(root){
// Mate in one: move the white queen. Pieces: K Q R (white), k p (black).
const PUZZLES=[
 {name:'Corner Crown',pieces:{'0,0':'k','1,2':'Q','2,2':'K'}},
 {name:'Back Rank Kiss',pieces:{'7,7':'k','5,6':'Q','5,5':'K'}},
 {name:'Pawn Cage',pieces:{'4,0':'k','3,1':'p','5,1':'p','3,2':'Q','5,2':'K'}},
 {name:'Rook Shadow',pieces:{'3,0':'k','2,1':'p','4,1':'p','5,3':'Q','3,5':'R','0,7':'K'}}];
function parse(p){const board={};
 for(const k in p.pieces){const[x,y]=k.split(',').map(Number);
  board[k]={type:p.pieces[k],x,y};}
 return board;}
function make(i){return{index:i||0,board:parse(PUZZLES[i||0]),
 solved:false,tries:0};}
function queenPos(s){return Object.values(s.board).find(p=>p.type==='Q');}
function rayClear(board,x1,y1,x2,y2){const dx=Math.sign(x2-x1),dy=Math.sign(y2-y1);
 let x=x1+dx,y=y1+dy;
 while(x!==x2||y!==y2){if(board[x+','+y])return false;x+=dx;y+=dy;}
 return true;}
function attacks(board,piece,x,y){const dx=x-piece.x,dy=y-piece.y;
 if(dx===0&&dy===0)return false;
 if(piece.type==='K')return Math.max(Math.abs(dx),Math.abs(dy))===1;
 if(piece.type==='R'){if(dx!==0&&dy!==0)return false;
  return rayClear(board,piece.x,piece.y,x,y);}
 if(piece.type==='Q'){if(dx!==0&&dy!==0&&Math.abs(dx)!==Math.abs(dy))return false;
  return rayClear(board,piece.x,piece.y,x,y);}
 return false;}
function whiteAttacks(board,x,y){
 return Object.values(board).filter(p=>'KQR'.includes(p.type))
  .some(p=>attacks(board,p,x,y));}
function isMate(board){const king=Object.values(board).find(p=>p.type==='k');
 if(!whiteAttacks(board,king.x,king.y))return false;
 for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
  if(!dx&&!dy)continue;const x=king.x+dx,y=king.y+dy;
  if(x<0||y<0||x>7||y>7)continue;
  const occ=board[x+','+y];
  if(occ&&(occ.type==='k'||occ.type==='p'))continue;
  // simulate king move (possibly capturing)
  const next={};for(const k in board)next[k]=board[k];
  delete next[king.x+','+king.y];delete next[x+','+y];
  next[x+','+y]={type:'k',x,y};
  if(!whiteAttacks(next,x,y))return false;}
 // black pawn could block/capture the checking piece?
 const checkers=Object.values(board).filter(p=>
  (p.type==='Q'||p.type==='R')&&attacks(board,p,king.x,king.y));
 if(checkers.length===1){const c=checkers[0];
  const between=[];const dx=Math.sign(king.x-c.x),dy=Math.sign(king.y-c.y);
  let x=c.x+dx,y=c.y+dy;
  while(x!==king.x||y!==king.y){between.push([x,y]);x+=dx;y+=dy;}
  for(const p of Object.values(board).filter(p=>p.type==='p')){
   // pawn moves toward increasing y in our puzzles (black at top)
   const moves=[[p.x,p.y+1]];
   if(p.y===1)moves.push([p.x,p.y+2]);
   for(const[mx,my]of moves){
    if(board[mx+','+my])continue;
    if(between.some(b=>b[0]===mx&&b[1]===my))return false;}
   for(const cx of[p.x-1,p.x+1]){
    if(cx===c.x&&p.y+1===c.y)return false;}}}
 return true;}
function tryMove(s,x,y){if(s.solved)return{ok:false,reason:'solved'};
 const q=queenPos(s);s.tries++;
 const occ=s.board[x+','+y];
 if(occ&&'KQRk'.includes(occ.type))return{ok:false,reason:'blocked'};
 if(!attacks(s.board,q,x,y))return{ok:false,reason:'illegal'};
 const next={};for(const k in s.board)next[k]=s.board[k];
 delete next[q.x+','+q.y];delete next[x+','+y];
 next[x+','+y]={type:'Q',x,y};
 if(isMate(next)){s.board=next;s.solved=true;return{ok:true,mate:true};}
 return{ok:true,mate:false,board:next};}
function rating(s){if(s.tries<=1)return 'Grandmaster touch!';
 if(s.tries<=3)return 'Sharp eye.';return 'Mate found — that counts.';}
const api={PUZZLES,make,queenPos,attacks,whiteAttacks,isMate,tryMove,rating};
if(typeof module!=='undefined')module.exports=api;root.ChessLogic=api
})(typeof window!=='undefined'?window:globalThis);
