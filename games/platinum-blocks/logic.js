(function(root){
const SHAPES={I:[[1,1,1,1]],O:[[1,1],[1,1]],T:[[0,1,0],[1,1,1]],S:[[0,1,1],[1,1,0]],Z:[[1,1,0],[0,1,1]],J:[[1,0,0],[1,1,1]],L:[[0,0,1],[1,1,1]]};
const KEYS=Object.keys(SHAPES);
function empty(w,h){return Array.from({length:h||20},()=>Array(w||10).fill(0))}
function rotate(m){return m[0].map((_,i)=>m.map(r=>r[i]).reverse())}
function collides(b,m,x,y){for(let r=0;r<m.length;r++)for(let c=0;c<m[r].length;c++){if(!m[r][c])continue;
 const xx=x+c,yy=y+r;if(xx<0||xx>=b[0].length||yy>=b.length)return true;
 if(yy>=0&&b[yy][xx])return true}return false}
function merge(b,m,x,y,val){const n=b.map(r=>r.slice());
 for(let r=0;r<m.length;r++)for(let c=0;c<m[r].length;c++)
  if(m[r][c]&&y+r>=0)n[y+r][x+c]=val||1;return n}
function clear(b){const kept=b.filter(r=>r.some(v=>!v));const lines=b.length-kept.length;
 while(kept.length<b.length)kept.unshift(Array(b[0].length).fill(0));
 return{board:kept,lines,score:[0,100,300,500,800][lines]||0}}
function spawn(rng){rng=rng||Math.random;const k=KEYS[Math.floor(rng()*KEYS.length)];
 return{key:k,matrix:SHAPES[k].map(r=>r.slice()),x:3,y:-1}}
const api={SHAPES,empty,rotate,collides,merge,clear,spawn};
if(typeof module!=='undefined')module.exports=api;root.BlocksLogic=api
})(typeof window!=='undefined'?window:globalThis);
