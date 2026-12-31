(function(root){
function make(){const b=Array.from({length:8},()=>Array(8).fill(null));
 for(let r=0;r<3;r++)for(let c=0;c<8;c++)if((r+c)%2)b[r][c]='b';
 for(let r=5;r<8;r++)for(let c=0;c<8;c++)if((r+c)%2)b[r][c]='r';
 return{board:b,turn:'r',captured:{r:0,b:0},mustContinue:null};}
function colorOf(p){return p?p.toLowerCase():null;}
function dirs(p){if(p==='r')return[[-1,-1],[-1,1]];
 if(p==='b')return[[1,-1],[1,1]];return[[-1,-1],[-1,1],[1,-1],[1,1]];}
function inside(r,c){return r>=0&&c>=0&&r<8&&c<8;}
function pieceMoves(s,r,c){const p=s.board[r][c];if(!p)return[];
 const caps=[],steps=[];
 for(const[dr,dc]of dirs(p)){
  const r1=r+dr,c1=c+dc,r2=r+2*dr,c2=c+2*dc;
  if(inside(r2,c2)&&s.board[r1][c1]&&colorOf(s.board[r1][c1])!==colorOf(p)&&!s.board[r2][c2])
   caps.push({from:[r,c],to:[r2,c2],capture:[r1,c1]});
  else if(inside(r1,c1)&&!s.board[r1][c1])steps.push({from:[r,c],to:[r1,c1],capture:null});}
 return caps.length?caps:steps;}
function moves(s,color){color=color||s.turn;let all=[];
 if(s.mustContinue&&color===s.turn){
  return pieceMoves(s,s.mustContinue[0],s.mustContinue[1]).filter(m=>m.capture);}
 for(let r=0;r<8;r++)for(let c=0;c<8;c++)
  if(colorOf(s.board[r][c])===color)all=all.concat(pieceMoves(s,r,c));
 const caps=all.filter(m=>m.capture);
 return caps.length?caps:all;}
function apply(s,m){const legal=moves(s).some(x=>x.from[0]===m.from[0]&&x.from[1]===m.from[1]&&x.to[0]===m.to[0]&&x.to[1]===m.to[1]);
 if(!legal)return false;
 let p=s.board[m.from[0]][m.from[1]];s.board[m.from[0]][m.from[1]]=null;
 if(m.capture){s.board[m.capture[0]][m.capture[1]]=null;s.captured[colorOf(p)]++;}
 if(p==='r'&&m.to[0]===0)p='R';if(p==='b'&&m.to[0]===7)p='B';
 s.board[m.to[0]][m.to[1]]=p;
 // multi-jump: same piece must keep capturing
 if(m.capture){s.mustContinue=m.to;
  const more=pieceMoves(s,m.to[0],m.to[1]).filter(x=>x.capture);
  if(more.length)return true;}
 s.mustContinue=null;s.turn=s.turn==='r'?'b':'r';return true;}
function counts(s){let r=0,b=0;for(const row of s.board)for(const p of row){
 if(colorOf(p)==='r')r++;if(colorOf(p)==='b')b++;}return{r,b};}
function winner(s){const n=counts(s);
 if(!n.r)return 'b';if(!n.b)return 'r';
 if(moves(s,s.turn).length===0)return s.turn==='r'?'b':'r';return null;}
function aiMove(s,rng){rng=rng||Math.random;const ms=moves(s,'b');if(!ms.length)return null;
 let best=-1e9,picks=[];
 for(const m of ms){let v=(m.capture?100:0)+m.to[0]*2+rng()*6;
  const p=s.board[m.from[0]][m.from[1]];
  if(p==='b'&&m.to[0]===7)v+=40;
  if(m.to[1]===0||m.to[1]===7)v+=3; // edges are safer
  if(v>best){best=v;picks=[m];}else if(v===best)picks.push(m);}
 const m=picks[Math.floor(rng()*picks.length)];apply(s,m);return m;}
const api={make,moves,pieceMoves,apply,counts,winner,aiMove,colorOf};
if(typeof module!=='undefined')module.exports=api;root.CheckersLogic=api
})(typeof window!=='undefined'?window:globalThis);
