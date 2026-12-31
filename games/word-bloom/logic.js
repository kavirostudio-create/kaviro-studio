(function(root){
const WORDS=['lantern','harbor','meadow','puzzle','garden','bridge','candle','forest','island','market','orange','planet','quiet','river','silver','turtle','velvet','window','yellow','zephyr'];
function scramble(word,rng){rng=rng||Math.random;const a=word.split('');
for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
return a.join('')===word?scramble(word,rng):a.join('')}
function check(word,guess){return word.toLowerCase()===String(guess).trim().toLowerCase()}
function points(word,secondsLeft){return word.length*10+Math.max(0,secondsLeft)}
function pick(rng){rng=rng||Math.random;return WORDS[Math.floor(rng()*WORDS.length)]}
const api={WORDS,scramble,check,points,pick};if(typeof module!=='undefined')module.exports=api;root.WordLogic=api})(typeof window!=='undefined'?window:globalThis);
