(function(root){function nextSeq(seq,rng){rng=rng||Math.random;return seq.concat(Math.floor(rng()*4))}
function check(seq,input){for(let i=0;i<input.length;i++)if(input[i]!==seq[i])return'wrong';return input.length===seq.length?'complete':'ok'}
const api={nextSeq,check};if(typeof module!=='undefined')module.exports=api;root.EchoLogic=api})(typeof window!=='undefined'?window:globalThis);
