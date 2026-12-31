(function(root){
function flood(grid,color){const n=grid.length,g=grid.map(r=>r.slice()),from=g[0][0];if(from===color)return g;
const region=new Set(['0,0']);let grew=true;
while(grew){grew=false;for(const k of Array.from(region)){const[x,y]=k.split(',').map(Number);
for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,nk=nx+','+ny;
if(nx<0||ny<0||nx>=n||ny>=n||region.has(nk))continue;
if(grid[ny][nx]===from||grid[ny][nx]===color){region.add(nk);grew=true}}}}
for(const k of region){const[x,y]=k.split(',').map(Number);g[y][x]=color}return g}
function won(grid){return grid.every(r=>r.every(c=>c===grid[0][0]))}
function make(n,colors,rng){rng=rng||Math.random;return Array.from({length:n},()=>Array.from({length:n},()=>Math.floor(rng()*colors)))}
const api={flood,won,make};if(typeof module!=='undefined')module.exports=api;root.FloodLogic=api})(typeof window!=='undefined'?window:globalThis);
