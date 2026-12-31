(function(root){
const DIRS=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
function make(size,start){
 size=size||6;start=start||[2,2];
 const board=Array.from({length:size},()=>Array(size).fill(0));
 board[start[0]][start[1]]=1;
 return{size,board,pos:start.slice(),count:1};}
function moves(s){
 return DIRS.map(([dr,dc])=>[s.pos[0]+dr,s.pos[1]+dc])
  .filter(([r,c])=>r>=0&&c>=0&&r<s.size&&c<s.size&&s.board[r][c]===0);}
function canMove(s,r,c){return moves(s).some(([mr,mc])=>mr===r&&mc===c)}
function move(s,r,c){
 if(!canMove(s,r,c))return false;
 s.count++;s.board[r][c]=s.count;s.pos=[r,c];return true;}
function over(s){return moves(s).length===0}
function won(s){return s.count===s.size*s.size}
function rating(s){
 if(won(s))return 'Perfect tour — every square visited!';
 const left=s.size*s.size-s.count;
 return 'No moves left — '+s.count+' of '+(s.size*s.size)+' squares ('+left+' unvisited).';}
const api={make,moves,canMove,move,over,won,rating};
if(typeof module!=='undefined')module.exports=api;root.KnightLogic=api
})(typeof window!=='undefined'?window:globalThis);
