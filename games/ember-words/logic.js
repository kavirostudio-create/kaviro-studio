(function(root){
const WORDS=['lantern','harbour','velvet','crystal','meadow','compass','journey','emerald','thunder','willow','marble','sapphire','voyage','garden','phoenix','candle','breeze','fortune','horizon','labyrinth'];
function pick(rng){rng=rng||Math.random;return WORDS[Math.floor(rng()*WORDS.length)]}
function guess(word,letter,guessed){letter=String(letter).toLowerCase();
 if(guessed.includes(letter))return{hit:word.includes(letter),guessed:guessed.slice(),repeat:true};
 return{hit:word.includes(letter),guessed:guessed.concat(letter),repeat:false}}
function mask(word,guessed){return word.split('').map(ch=>guessed.includes(ch)?ch:'_').join(' ')}
function misses(word,guessed){return guessed.filter(ch=>!word.includes(ch)).length}
function state(word,guessed,max){max=max||6;
 if(word.split('').every(ch=>guessed.includes(ch)))return'won';
 if(misses(word,guessed)>=max)return'lost';return'playing'}
function score(word,guessed){return Math.max(50,word.length*40-misses(word,guessed)*35)}
const api={WORDS,pick,guess,mask,misses,state,score};
if(typeof module!=='undefined')module.exports=api;root.EmberLogic=api
})(typeof window!=='undefined'?window:globalThis);
