(function(root){
const QUESTIONS=[
{q:'What is the capital of Estonia?',a:['Tallinn','Tartu','Narva','Pärnu'],c:0},
{q:'Which sea borders Estonia?',a:['Black Sea','Baltic Sea','North Sea','Caspian Sea'],c:1},
{q:'What is the capital of Finland?',a:['Turku','Tampere','Helsinki','Oulu'],c:2},
{q:'Which is the longest river in Europe?',a:['Danube','Rhine','Elbe','Volga'],c:3},
{q:'What is the capital of Japan?',a:['Kyoto','Tokyo','Osaka','Nagoya'],c:1},
{q:'Which country has the largest population?',a:['China','USA','India','Indonesia'],c:2},
{q:'The Sahara is mainly on which continent?',a:['Asia','Australia','South America','Africa'],c:3},
{q:'What is the capital of Australia?',a:['Sydney','Canberra','Melbourne','Perth'],c:1},
{q:'Which ocean is the largest?',a:['Atlantic','Indian','Pacific','Arctic'],c:2},
{q:'Mount Everest sits on the border of Nepal and…?',a:['India','Bhutan','China','Pakistan'],c:2},
{q:'What is the capital of Canada?',a:['Toronto','Vancouver','Ottawa','Montreal'],c:2},
{q:'Which European country is shaped like a boot?',a:['Spain','Greece','Portugal','Italy'],c:3},
{q:'The Danube flows into which sea?',a:['Black Sea','Baltic Sea','Adriatic Sea','Aegean Sea'],c:0},
{q:'What is the smallest country in the world?',a:['Monaco','Vatican City','Malta','Liechtenstein'],c:1},
{q:'Which desert is the largest hot desert?',a:['Gobi','Kalahari','Sahara','Mojave'],c:2},
{q:'What is the capital of Iceland?',a:['Akureyri','Reykjavik','Keflavik','Höfn'],c:1},
{q:'Which strait separates Spain and Morocco?',a:['Bosphorus','Gibraltar','Messina','Dover'],c:1},
{q:'Lake Baikal is in which country?',a:['Mongolia','Kazakhstan','Russia','China'],c:2},
{q:'What is the capital of Brazil?',a:['Rio de Janeiro','São Paulo','Brasilia','Salvador'],c:2},
{q:'Which island is the largest in the Mediterranean?',a:['Sardinia','Corsica','Crete','Sicily'],c:3},
{q:'The equator passes through which of these?',a:['Kenya','Egypt','Turkey','Japan'],c:0},
{q:'What is the capital of Norway?',a:['Bergen','Oslo','Trondheim','Tromsø'],c:1},
{q:'Which country is home to the kangaroo?',a:['New Zealand','South Africa','Australia','Brazil'],c:2},
{q:'The Rhine rises in which country?',a:['Germany','Austria','France','Switzerland'],c:3}];
function shuffle(arr,rng){rng=rng||Math.random;const d=arr.slice();
  for(let i=d.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));
    const t=d[i];d[i]=d[j];d[j]=t}return d}
function makeQuiz(rng,count){count=count||10;
  return shuffle(QUESTIONS,rng).slice(0,count).map(item=>{
    const order=shuffle(item.a.map((text,i)=>({text:text,ok:i===item.c})),rng);
    return{q:item.q,options:order.map(o=>o.text),
      correct:order.findIndex(o=>o.ok)}})}
function points(secondsLeft){return 100+Math.max(0,Math.floor(secondsLeft))*5}
function grade(score,total){const p=total?score/(total*150):0;
  return p>=0.85?'Atlas master':p>=0.65?'Seasoned traveller':
    p>=0.4?'Map reader':'Keep exploring'}
const api={QUESTIONS,shuffle,makeQuiz,points,grade};
if(typeof module!=='undefined')module.exports=api;root.QuizLogic=api
})(typeof window!=='undefined'?window:globalThis);
