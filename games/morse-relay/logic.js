(function(root){'use strict';
var CODE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',
K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',
W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
var LETTERS=Object.keys(CODE);
function choicesFor(letter,rng){var pool=LETTERS.filter(function(x){return x!==letter});
 var out=[letter];while(out.length<4){var c=pool[Math.floor(rng()*pool.length)];
  if(out.indexOf(c)<0)out.push(c)}
 return out.sort(function(){return rng()-0.5})}
function encode(word){return word.toUpperCase().split('').map(function(c){return CODE[c]}).join(' ')}
function scoreFor(streak,secondsLeft){return 100+streak*15+secondsLeft}
var api={CODE:CODE,LETTERS:LETTERS,choicesFor:choicesFor,encode:encode,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.MorseRelay=api})(typeof window!=='undefined'?window:this);
