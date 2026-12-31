(function(root){
function overlap(a,b){const left=Math.max(a.x,b.x),right=Math.min(a.x+a.w,b.x+b.w);return right>left?{x:left,w:right-left}:null}
function place(prev,cur){const o=overlap(prev,cur);if(!o)return{ok:false,block:null,perfect:false};
const perfect=Math.abs(prev.x-cur.x)<4&&Math.abs(prev.w-cur.w)<4;
return{ok:true,block:perfect?{x:prev.x,w:prev.w}:o,perfect}}
function scoreFor(height,perfects){return height*10+perfects*25}
const api={overlap,place,scoreFor};if(typeof module!=='undefined')module.exports=api;root.StackLogic=api})(typeof window!=='undefined'?window:globalThis);
