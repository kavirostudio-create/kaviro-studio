(function(root){
const WORDS=['quartz','lantern','velvet','harbor','copper','meadow','orbit','silver','garden','window',
'journey','crystal','breeze','amber','willow','marble','signal','pocket','velour','thunder',
'compass','feather','glacier','horizon','ivory','jasmine','kingdom','lagoon','magnet','nebula',
'orchard','pebble','quiver','ribbon','sapphire','tundra','umbrella','voyage','walnut','zephyr',
'anchor','bridge','candle','desert','ember','forest','garnet','hammock','island','jungle'];
function make(rng){const r=rng||Math.random;const queue=[];
  for(let i=0;i<60;i++){let w=WORDS[Math.floor(r()*WORDS.length)];
    if(queue.length&&w===queue[queue.length-1])w=WORDS[(WORDS.indexOf(w)+7)%WORDS.length];
    queue.push(w);}
  return{queue,index:0,score:0,correct:0,wrong:0,chars:0,timeLeft:60,over:false,streak:0,bestStreak:0};}
function current(s){return s.queue[s.index]||'';}
function submit(s,input){
  if(s.over)return{ok:false};
  const word=current(s),guess=String(input||'').trim().toLowerCase();
  if(!guess)return{ok:false,empty:true};
  s.index++;
  if(guess===word){s.correct++;s.chars+=word.length;s.streak++;
    s.bestStreak=Math.max(s.bestStreak,s.streak);
    const pts=word.length*10+Math.min(50,s.streak*5);s.score+=pts;
    return{ok:true,correct:true,points:pts,word};}
  s.wrong++;s.streak=0;s.score=Math.max(0,s.score-15);
  return{ok:true,correct:false,points:-15,word};}
function tick(s,dt){if(s.over)return s;s.timeLeft-=dt;
  if(s.timeLeft<=0){s.timeLeft=0;s.over=true;}return s;}
function wpm(s,elapsed){const mins=(elapsed==null?(60-s.timeLeft):elapsed)/60;
  if(mins<=0)return 0;return Math.round((s.chars/5)/mins);}
function accuracy(s){const total=s.correct+s.wrong;return total?Math.round(100*s.correct/total):100;}
function rating(s){const w=wpm(s);
  if(w>=55)return'Quartz fingers — blistering!';
  if(w>=40)return'Swift and clean.';
  if(w>=25)return'Steady typing. Push the streaks.';
  return'Warm up those fingers — rematch?';}
const api={WORDS,make,current,submit,tick,wpm,accuracy,rating};
if(typeof module!=='undefined')module.exports=api;root.TypistLogic=api;
})(typeof window!=='undefined'?window:globalThis);
