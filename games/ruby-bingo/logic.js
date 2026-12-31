(function(root){
function shuffled(a,rng){a=a.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a}
function make(rng){
 rng=rng||Math.random;
 const card=[];
 for(let r=0;r<5;r++)card.push([]);
 for(let c=0;c<5;c++){
  const pool=shuffled(Array.from({length:15},(_,i)=>c*15+i+1),rng).slice(0,5);
  for(let r=0;r<5;r++)card[r][c]=pool[r];}
 card[2][2]=0; // free centre
 const balls=shuffled(Array.from({length:75},(_,i)=>i+1),rng);
 return{card,balls,drawn:[],won:false};}
function isMarked(s,r,c){return s.card[r][c]===0||s.drawn.includes(s.card[r][c])}
function lines(s){
 const out=[];
 const check=cells=>cells.every(([r,c])=>isMarked(s,r,c));
 for(let r=0;r<5;r++)if(check([0,1,2,3,4].map(c=>[r,c])))out.push('row'+r);
 for(let c=0;c<5;c++)if(check([0,1,2,3,4].map(r=>[r,c])))out.push('col'+c);
 if(check([0,1,2,3,4].map(i=>[i,i])))out.push('diag');
 if(check([0,1,2,3,4].map(i=>[i,4-i])))out.push('anti');
 return out;}
function draw(s){
 if(s.won||!s.balls.length)return null;
 const ball=s.balls.shift();s.drawn.push(ball);
 if(lines(s).length)s.won=true;
 return ball;}
function letter(ball){return 'BINGO'[Math.floor((ball-1)/15)]}
const api={make,draw,lines,isMarked,letter};
if(typeof module!=='undefined')module.exports=api;root.BingoLogic=api
})(typeof window!=='undefined'?window:globalThis);
