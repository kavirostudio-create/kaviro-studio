(function(root){
const PUZZLES=[
{name:'Golden Crown',rows:['X...X','.X.X.','.XXX.','XXXXX','.XXX.']},
{name:'Pearl Ship',rows:['..X..','..XX.','..X..','XXXXX','.XXX.']},
{name:'Opal Heart',rows:['.X.X.','XXXXX','XXXXX','.XXX.','..X..']}];
function clues(line){const out=[];let n=0;for(const c of line){if(c==='X')n++;else if(n){out.push(n);n=0;}}if(n)out.push(n);return out.length?out:[0];}
function make(i){i=i||0;const p=PUZZLES[i];return{index:i,name:p.name,sol:p.rows.map(r=>r.split('').map(c=>c==='X'?1:0)),
grid:Array.from({length:5},()=>Array(5).fill(0)),marks:0,mistakes:0,solved:false,
rowClues:p.rows.map(clues),colClues:[0,1,2,3,4].map(x=>clues(p.rows.map(r=>r[x]).join('')))};}
function toggle(s,x,y){if(s.solved||x<0||y<0||x>4||y>4)return false;
 const before=s.grid[y][x];s.grid[y][x]=before?0:1;s.marks++;
 if(s.grid[y][x]===1&&s.sol[y][x]===0)s.mistakes++;
 s.solved=s.grid.every((r,yy)=>r.every((v,xx)=>v===s.sol[yy][xx]));return true;}
function filled(s){return s.grid.flat().reduce((a,b)=>a+b,0);}
function rating(s){if(!s.solved)return 'Keep painting the opal.';if(s.mistakes===0)return 'Flawless mosaic!';if(s.mistakes<=3)return 'Bright and clean.';return 'Solved — the picture shines.';}
const api={PUZZLES,clues,make,toggle,filled,rating};
if(typeof module!=='undefined')module.exports=api;root.NonogramLogic=api;
})(typeof window!=='undefined'?window:globalThis);
