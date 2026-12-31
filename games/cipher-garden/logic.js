(function(root){
function makeCode(rng){rng=rng||Math.random;return Array.from({length:4},()=>Math.floor(rng()*6))}
function evaluate(code,guess){let exact=0;const c={},g={};
 for(let i=0;i<4;i++){if(code[i]===guess[i])exact++;else{c[code[i]]=(c[code[i]]||0)+1;g[guess[i]]=(g[guess[i]]||0)+1}}
 let near=0;for(const k in g)near+=Math.min(g[k],c[k]||0);
 return{exact:exact,near:near,won:exact===4}}
function points(guessesLeft){return 100+guessesLeft*40}
const api={makeCode,evaluate,points};
if(typeof module!=='undefined')module.exports=api;root.CipherLogic=api
})(typeof window!=='undefined'?window:globalThis);
