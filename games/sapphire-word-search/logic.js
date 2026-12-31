(function(root){
const WORDS=['GOLD','OPAL','RUBY','JADE','PEARL','AMBER'];
const SIZE=8;
function make(rng){rng=rng||Math.random;const grid=Array.from({length:SIZE},()=>Array(SIZE).fill(''));
 const placed=[];
 for(const word of WORDS){let done=false;
  for(let tries=0;tries<300&&!done;tries++){const horiz=rng()<0.5;
   const x=Math.floor(rng()*(horiz?SIZE-word.length+1:SIZE));
   const y=Math.floor(rng()*(horiz?SIZE:SIZE-word.length+1));
   let ok=true;const cells=[];
   for(let i=0;i<word.length;i++){const cx=x+(horiz?i:0),cy=y+(horiz?0:i);
    if(grid[cy][cx]&&grid[cy][cx]!==word[i])ok=false;cells.push([cx,cy]);}
   if(ok){cells.forEach((c,i)=>grid[c[1]][c[0]]=word[i]);
    placed.push({word,cells,found:false});done=true;}}
  if(!done)throw new Error('placement failed '+word);}
 const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++)if(!grid[y][x])
  grid[y][x]=letters[Math.floor(rng()*26)];
 return{grid,placed,found:0,over:false};}
function trySelect(s,a,b){if(s.over)return null;
 for(const p of s.placed){if(p.found)continue;const c=p.cells;
  const fwd=c[0][0]===a[0]&&c[0][1]===a[1]&&c[c.length-1][0]===b[0]&&c[c.length-1][1]===b[1];
  const rev=c[0][0]===b[0]&&c[0][1]===b[1]&&c[c.length-1][0]===a[0]&&c[c.length-1][1]===a[1];
  if(fwd||rev){p.found=true;s.found++;if(s.found===s.placed.length)s.over=true;return p.word;}}
 return null;}
function foundCells(s){const set=new Set();s.placed.filter(p=>p.found)
 .forEach(p=>p.cells.forEach(c=>set.add(c[0]+','+c[1])));return set;}
function rating(s){return s.over?'Every jewel found — sapphire clear!':'Tap the first and last letter of a hidden jewel word.';}
const api={WORDS,SIZE,make,trySelect,foundCells,rating};
if(typeof module!=='undefined')module.exports=api;root.WordSearchLogic=api;
})(typeof window!=='undefined'?window:globalThis);
