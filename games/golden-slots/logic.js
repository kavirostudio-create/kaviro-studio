(function(root){
// Free chips only — no real money, ever.
const SYMBOLS=['🍒','🍋','🔔','⭐','💎','👑','7️⃣'];
const WEIGHTS=[26,24,18,14,9,6,3]; // percent-ish, sums to 100
const PAY3={'🍒':8,'🍋':10,'🔔':16,'⭐':25,'💎':60,'👑':120,'7️⃣':300};
function pick(rng){let r=rng()*100;
 for(let i=0;i<SYMBOLS.length;i++){r-=WEIGHTS[i];if(r<0)return SYMBOLS[i];}
 return SYMBOLS[0];}
function make(rng){return{balance:500,bet:10,spins:0,biggest:0,
 reels:['👑','💎','7️⃣'],lastWin:0,_rng:rng||Math.random,over:false};}
function payout(reels,bet){
 if(reels[0]===reels[1]&&reels[1]===reels[2])return PAY3[reels[0]]*bet;
 const cherries=reels.filter(s=>s==='🍒').length;
 if(cherries===2)return 3*bet;
 if(cherries===1)return bet;
 if(reels[0]===reels[1]||reels[1]===reels[2])return bet;
 return 0;}
function spin(s){if(s.over||s.balance<s.bet)return null;
 s.balance-=s.bet;s.spins++;
 s.reels=[pick(s._rng),pick(s._rng),pick(s._rng)];
 s.lastWin=payout(s.reels,s.bet);
 s.balance+=s.lastWin;
 if(s.lastWin>s.biggest)s.biggest=s.lastWin;
 if(s.balance<s.bet)s.over=true;
 return{reels:s.reels.slice(),win:s.lastWin};}
function rating(s){if(s.biggest>=1200)return 'Jackpot royalty!';
 if(s.balance>=1000)return 'The vault bows to you.';
 if(s.balance>=500)return 'Ahead of the house.';
 if(s.balance>0)return 'Still in the game.';
 return 'Out of chips — free refill awaits.';}
const api={SYMBOLS,WEIGHTS,PAY3,pick,make,payout,spin,rating};
if(typeof module!=='undefined')module.exports=api;root.SlotsLogic=api
})(typeof window!=='undefined'?window:globalThis);
