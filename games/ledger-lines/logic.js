(function(root){'use strict';
function makeRound(rng){var grid=[];for(var i=0;i<16;i++)grid.push(1+Math.floor(rng()*9));
 var path=[Math.floor(rng()*16)],guard=0;
 while(path.length<4&&guard++<200){var cur=path[path.length-1],r=Math.floor(cur/4),c=cur%4;
  var opts=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nr=r+d[0],nc=c+d[1];
   if(nr>=0&&nr<4&&nc>=0&&nc<4&&path.indexOf(nr*4+nc)<0)opts.push(nr*4+nc)});
  if(!opts.length)break;path.push(opts[Math.floor(rng()*opts.length)])}
 var target=path.reduce(function(a,i){return a+grid[i]},0);
 return{grid:grid,target:target,solution:path}}
function adjacent(a,b){var ra=Math.floor(a/4),ca=a%4,rb=Math.floor(b/4),cb=b%4;
 return Math.abs(ra-rb)+Math.abs(ca-cb)===1}
function pathSum(grid,path){return path.reduce(function(a,i){return a+grid[i]},0)}
function canExtend(path,i){return path.indexOf(i)<0&&(!path.length||adjacent(path[path.length-1],i))}
function scoreFor(pathLen,secondsLeft){return 120+pathLen*30+secondsLeft*2}
var api={makeRound:makeRound,adjacent:adjacent,pathSum:pathSum,canExtend:canExtend,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.LedgerLines=api})(typeof window!=='undefined'?window:this);
