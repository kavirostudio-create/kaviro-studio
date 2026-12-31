(function(root){
function make(n){
 n=n||4;
 const first=[];for(let d=n;d>=1;d--)first.push(d);
 return{n,pegs:[first,[],[]],moves:0};}
function top(s,p){const peg=s.pegs[p];return peg.length?peg[peg.length-1]:null}
function canMove(s,from,to){
 if(from===to||from<0||from>2||to<0||to>2)return false;
 const d=top(s,from);if(d===null)return false;
 const t=top(s,to);return t===null||d<t;}
function move(s,from,to){
 if(!canMove(s,from,to))return false;
 s.pegs[to].push(s.pegs[from].pop());s.moves++;return true;}
function won(s){return s.pegs[2].length===s.n}
function minMoves(n){return Math.pow(2,n)-1}
function rating(s){
 if(!won(s))return '';
 const m=minMoves(s.n);
 return s.moves===m?'Flawless — solved in the minimum '+m+' moves!':
  'Solved in '+s.moves+' moves (minimum is '+m+').';}
const api={make,top,canMove,move,won,minMoves,rating};
if(typeof module!=='undefined')module.exports=api;root.HanoiLogic=api
})(typeof window!=='undefined'?window:globalThis);
