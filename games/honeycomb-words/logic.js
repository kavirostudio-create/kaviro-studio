(function(root){'use strict';
var PUZZLES=[
{center:'A',outer:['E','R','T','S','P','L'],words:['PART','PAST','TRAP','STAR','LATE','PLATE','PLEAT','STAPLE','PLASTER','STAPLER','PETALS','REPEAT','ATLAS','PARSE','SPARE','SPEAR','RATE','TAPE','LEAP','PALE','SALE','TALE','SLATE','LASER','ALERT','ALTER','LATER','PEARL','LEAPT','PETAL','PASTEL','APTER']},
{center:'O',outer:['C','N','R','T','I','A'],words:['ACTION','CATION','CARTOON','CARTON','CARROT','ACTOR','RATION','NATION','NOTION','ICONIC','TONIC','COAT','COIN','CORN','ROOT','AORTA','RATIO','TRIO','IRON','CORONATION','CONTAIN','ORCA','ROAN','CANTOR']},
{center:'I',outer:['G','N','S','T','R','E'],words:['STRING','STINGER','RESTING','INGEST','RESIGN','TIRING','RISING','SINGER','TIGER','ENTRIES','STEERING','INTEGER','REIGN','SIGN','SING','RING','GRIN','STIR','IRIS','SIRE','TIER','GINSENG','TRIG','RIGS','GIST','SITING','TIGERS']}];
function lettersOf(p){return[p.center].concat(p.outer)}
function isValid(p,word){word=word.toUpperCase();
 if(word.length<4||word.indexOf(p.center)<0)return false;
 var set=lettersOf(p);
 return word.split('').every(function(c){return set.indexOf(c)>=0})&&p.words.indexOf(word)>=0}
function isPangram(p,word){var set=lettersOf(p);
 return set.every(function(c){return word.toUpperCase().indexOf(c)>=0})}
function scoreWord(p,word){return word.length+(isPangram(p,word)?7:0)}
var api={PUZZLES:PUZZLES,lettersOf:lettersOf,isValid:isValid,isPangram:isPangram,scoreWord:scoreWord};
if(typeof module!=='undefined')module.exports=api;root.HoneycombWords=api})(typeof window!=='undefined'?window:this);
