(function(root){'use strict';
var COLORS=['ruby','sapphire','emerald','amber'];
function topRun(t){if(!t.length)return{color:null,count:0};var c=t[t.length-1],n=0;
 for(var i=t.length-1;i>=0&&t[i]===c;i--)n++;return{color:c,count:n}}
function canPour(a,b){if(!a.length||b.length>=4)return false;
 return !b.length||b[b.length-1]===a[a.length-1]}
function pour(tubes,from,to){var copy=tubes.map(function(t){return t.slice()});
 if(from===to||!canPour(copy[from],copy[to]))return null;
 var run=topRun(copy[from]),n=Math.min(run.count,4-copy[to].length);
 for(var i=0;i<n;i++)copy[to].push(copy[from].pop());return copy}
function isSolved(tubes){return tubes.every(function(t){return !t.length||
 (t.length===4&&t.every(function(c){return c===t[0]}))})}
function makeLevel(rng){var pool=[];COLORS.forEach(function(c){for(var i=0;i<4;i++)pool.push(c)});
 for(var i=pool.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t}
 var tubes=[];for(var k=0;k<4;k++)tubes.push(pool.slice(k*4,k*4+4));tubes.push([],[]);
 if(isSolved(tubes))return makeLevel(rng);return tubes}
function scoreFor(moves,seconds){return Math.max(100,1500-moves*18-seconds*2)}
var api={COLORS:COLORS,topRun:topRun,canPour:canPour,pour:pour,isSolved:isSolved,makeLevel:makeLevel,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.PrismPour=api})(typeof window!=='undefined'?window:this);
