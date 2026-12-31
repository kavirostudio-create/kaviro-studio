(function(root){
function makeBricks(rows,cols){const out=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)out.push({r,c,alive:true});return out}
function stepBall(ball,dt){return{x:ball.x+ball.vx*dt,y:ball.y+ball.vy*dt,vx:ball.vx,vy:ball.vy}}
function bounceWalls(ball,w,h,r){let{x,y,vx,vy}=ball;
if(x<r){x=r;vx=Math.abs(vx)}if(x>w-r){x=w-r;vx=-Math.abs(vx)}
if(y<r){y=r;vy=Math.abs(vy)}return{x,y,vx,vy,lost:y>h+r}}
function paddleBounce(ball,paddle,r){if(ball.vy>0&&ball.y+r>=paddle.y&&ball.y-r<=paddle.y+paddle.h&&ball.x>=paddle.x&&ball.x<=paddle.x+paddle.w){
const rel=(ball.x-(paddle.x+paddle.w/2))/(paddle.w/2);
return{x:ball.x,y:paddle.y-r,vx:rel*260,vy:-Math.abs(ball.vy)}}return null}
function brickHit(ball,brick,r){return brick.alive&&ball.x+r>brick.x&&ball.x-r<brick.x+brick.w&&ball.y+r>brick.y&&ball.y-r<brick.y+brick.h}
const api={makeBricks,stepBall,bounceWalls,paddleBounce,brickHit};if(typeof module!=='undefined')module.exports=api;root.BrickLogic=api})(typeof window!=='undefined'?window:globalThis);
