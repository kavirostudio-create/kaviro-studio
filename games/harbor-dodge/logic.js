(function(root){function collide(a,b){return Math.abs(a.x-b.x)<(a.r+b.r)&&Math.abs(a.y-b.y)<(a.r+b.r)}
function scoreFor(t,coins){return Math.floor(t)+coins*25}
const api={collide,scoreFor};if(typeof module!=='undefined')module.exports=api;root.HarborLogic=api})(typeof window!=='undefined'?window:globalThis);
