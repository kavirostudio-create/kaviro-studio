(function(root){'use strict';
var COLS=10,ROWS=13,COLORS=5;
function neighbors(r,c){var d=r%2?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]];
 return d.map(function(x){return[r+x[0],c+x[1]]}).filter(function(p){return p[0]>=0&&p[0]<ROWS&&p[1]>=0&&p[1]<COLS})}
function cluster(grid,r,c){var col=grid[r][c];if(col<0)return[];var seen={},out=[],st=[[r,c]];
 while(st.length){var p=st.pop(),k=p[0]+','+p[1];if(seen[k])continue;seen[k]=1;
  if(grid[p[0]][p[1]]!==col)continue;out.push(p);
  neighbors(p[0],p[1]).forEach(function(q){st.push(q)})}return out}
function cellCenter(r,c,size){return{x:size+c*size*2+(r%2?size:0),y:size+r*size*1.74}}
function snap(grid,x,y,size){var best=null,bd=1e18;
 for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){if(grid[r][c]>=0)continue;
  var touching=r===0||neighbors(r,c).some(function(p){return grid[p[0]][p[1]]>=0});
  if(!touching)continue;var m=cellCenter(r,c,size),d=(m.x-x)*(m.x-x)+(m.y-y)*(m.y-y);
  if(d<bd){bd=d;best=[r,c]}}return best}
function floating(grid){var keep={},st=[];
 for(var c=0;c<COLS;c++)if(grid[0][c]>=0)st.push([0,c]);
 while(st.length){var p=st.pop(),k=p[0]+','+p[1];if(keep[k]||grid[p[0]][p[1]]<0)continue;keep[k]=1;
  neighbors(p[0],p[1]).forEach(function(q){st.push(q)})}
 var out=[];for(var r=0;r<ROWS;r++)for(var c2=0;c2<COLS;c2++)
  if(grid[r][c2]>=0&&!keep[r+','+c2])out.push([r,c2]);return out}
function makeGrid(rng,filledRows){var g=[];for(var r=0;r<ROWS;r++){g.push([]);
 for(var c=0;c<COLS;c++)g[r].push(r<filledRows?Math.floor(rng()*COLORS):-1)}return g}
function presentColors(grid){var s={};grid.forEach(function(row){row.forEach(function(v){if(v>=0)s[v]=1})});
 return Object.keys(s).map(Number)}
var api={COLS:COLS,ROWS:ROWS,COLORS:COLORS,neighbors:neighbors,cluster:cluster,
 cellCenter:cellCenter,snap:snap,floating:floating,makeGrid:makeGrid,presentColors:presentColors};
if(typeof module!=='undefined')module.exports=api;root.BubbleReef=api})(typeof window!=='undefined'?window:this);
