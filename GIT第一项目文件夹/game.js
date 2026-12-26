"use strict";
const $=s=>document.querySelector(s), canvas=$("canvas"), c=canvas.getContext("2d");
const R=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)};
function line(x,y,u,v,color,w=1){
 const n=Math.ceil(Math.hypot(u-x,v-y))||1;
 for(let i=0;i<=n;i++)R(x+(u-x)*i/n,y+(v-y)*i/n,w,w,color);
}
function label(str,x,y,size,color="#fff8dc",align="center"){
 c.textAlign=align;c.font="bold "+size+"px Microsoft YaHei,sans-serif";
 c.fillStyle="#231924";c.fillText(str,x,y+1);c.fillStyle=color;c.fillText(str,x,y);
}
let seed=32;
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const specks=Array.from({length:950},()=>[rand()*480,111+rand()*189,1+Math.floor(rand()*4),rand()]);
function cloud(x,y){
 for(const [dx,dy,w,h] of [[0,8,49,5],[5,5,37,9],[12,1,14,9],[15,-2,9,5],[24,3,8,6],[37,6,8,5]]){
 R(x+dx,y+dy+3,w,h,"#afe9fa");R(x+dx,y+dy,w,h,"#fffdf2")}
}
function scene(t){
 for(let i=0;i<10;i++)R(0,i*10,480,10,"hsl(197,92%,"+(60+i*3)+"%)");
 for(const [y,w] of [[34,10],[37,16],[41,20],[49,16],[53,10]])R(397-w/2,y,w,5,"#fff19b");
 for(let i=0;i<6;i++)cloud((i*99+t*(2+i%3))%594-60,[33,48,27,41,56,30][i]);
 for(let x=0;x<480;x+=2){
 let y=51+Math.abs((x+20)%116-58)*.65;
 R(x,y,2,55,"#70b5c9");if(y<60+3*Math.sin(x))R(x,y,2,4,"#ddf8f2");
 R(x,78+9*Math.sin(x/27),2,35,"#46969b");
 R(x,88+5*Math.cos(x/23),2,20,"#287674");
 }
 for(let i=0;i<44;i++){
 let x=i*11,h=9+(i*17)%22;
 for(let j=0;j<h;j+=2)R(x-j/4,99-h+j,2+Math.floor(j/2),3,i%2?"#19565a":"#246867");
 }
 R(0,99,480,201,"#753e30");R(0,159,480,141,"#63342e");R(0,225,480,75,"#502b2b");
 for(const [x,y,w,k] of specks){
 if(k>.94){R(x,y,10,3,"#39232a55");R(x+3,y-2,5,2,"#39232a55")}
 else R(x,y,w,2,k>.52?"#ffab5530":"#260f2238");
 }
 for(let x=0;x<480;x+=4){
 let h=(x*13)%7;
 R(x,99,4,10+h,"#a65731");R(x,98,4,6+h/2,"#47732e");R(x,96,4,5,"#83bc37");R(x,95,4,2,"#cdf054");
 if(h===3)R(x,92,2,3,"#ffe584");
 }
 // 木架和卷扬机
 for(let x of [206,259]){R(x,80,7,27,"#40272a");R(x+1,82,3,22,"#b76836")}
 R(197,91,78,8,"#40272a");R(198,92,76,4,"#cd7b39");R(198,92,76,1,"#ffcf72");
 R(229,96,23,14,"#301e26");
 for(let x of [204,262])R(x,94,2,2,"#56322a");
}
const fox=[
"  bbbbbbbb  "," byyyyyyyyb "," byywwyyyyb ","bbggggggggbb","byyyyyyyyyyb"," bboooooobb "," bowboobwob "," bwwwoowwwb ","  bwwbbwwb  ","   brrrrb   ","  bobddbob  ","  bwbddbwb  ","   bbbbb b  "];
function miner(){
 const colors={b:"#352637",o:"#fa8236",w:"#fff3cb",y:"#ffda46",g:"#de8e21",r:"#ef4938",d:"#4284aa"};
 fox.forEach((row,y)=>[...row].forEach((a,x)=>{if(colors[a])R(203+x*2,65+y*2,2,2,colors[a])}));
 R(231,76,19,16,"#392834");R(233,78,15,12,"#7295a2");R(235,80,11,8,"#243b50");
 for(let i=0;i<4;i++)R(236+i*3,81,2,7,"#e2a060");
}
const types={
 gold:[140,17,43,"#783410","#ec8b0c","#ffce24","#fff59c"],
 nugget:[65,10,81,"#793614","#f29516","#ffd737","#fffcc1"],
 gem:[220,7,122,"#153458","#007ec9","#2ceafa","#eeffff"],
 rock:[15,14,35,"#2a222a","#53505b","#8a8690","#bdbabc"]
};
function ore(o,t){
 const {x,y,r,type}=o,a=types[type],gem=type==="gem";
 for(let j=-r;j<=r;j+=2){
 let q=j/r,w=Math.round(r*(gem?(q<-.35?.95+(q+.35)*.75:1-(q+.35)*.70):Math.sqrt(1-q*q)*(.94+.07*Math.sin(j*.5+x))));
 R(x-w-1,y+j,2*w+3,3,a[3]);
 if(Math.abs(j)<r-1){
 R(x-w+1,y+j,2*w-1,2,a[4]);
 R(x-w+1,y+j,Math.max(1,Math.floor(w*(1.45-q*.56))),2,a[5]);
 if(q<-.25)R(x-w+2,y+j,Math.floor(w*.85),2,a[6]);
 }
 }
 R(x-r*.45,y-r*.4,3,3,a[6]);
 if(type!=="rock"&&Math.sin(t*4+x)>.76){R(x+3,y-r-3,1,7,"white");R(x,y-r,7,1,"white")}
}
let level,score,target,time,mode,phase,angle,length,items,held,toast,muted=false,best=0,ctx;
try{best=+localStorage.cloudMineBest||0}catch{}
function beep(f){
 if(muted||!window.AudioContext)return;
 ctx??=new AudioContext();const osc=ctx.createOscillator(),g=ctx.createGain();
 osc.type="square";osc.frequency.value=f;osc.connect(g);g.connect(ctx.destination);
 g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.16);osc.start();osc.stop(ctx.currentTime+.17);
}
function start(l){
 level=l;score=0;target=500+(l-1)*150;time=60;mode="ready";phase="swing";angle=0;length=22;held=toast=null;
 seed=123+l;items=[];
 for(const type of ["gold","gold","gold","nugget","gem","nugget","rock","nugget","rock","gem","rock","nugget","rock","gem","nugget"]){
 const r=types[type][1];
 for(let i=0;i<500;i++){
 let x=Math.round(16+r+rand()*(448-2*r)),y=Math.round(117+r+rand()*(156-2*r));
 if(Math.abs(x-240)>2.55*(y-90)||items.some(o=>Math.hypot(o.x-x,o.y-y)<r+o.r+14))continue;
 items.push({x,y,r,type});break;
 }
 }
 $("#pause").textContent="暂停";updateBest();
}
function updateBest(){$("#best").textContent="单关最高  "+best+" G"}
let swing=0;
function tip(){return [240+length*Math.sin(angle),88+length*Math.cos(angle)]}
function action(){
 if(mode==="paused")return;
 if(mode==="lost"||mode==="won"){start(mode==="won"&&level<5?level+1:mode==="lost"?level:1);return}
 if(mode==="ready")mode="play";
 if(phase==="swing"){phase="out";beep(340)}
 else if(phase==="back"&&held){held=null;beep(135)}
}
function tick(dt){
 if(mode!=="play"&&mode!=="ready")return;
 if(toast)toast.life-=dt;
 if(phase==="swing"){swing+=dt*1.68;angle=1.24*Math.sin(swing)}
 if(mode==="ready")return;
 time=Math.max(0,time-dt);
 if(phase==="out"){
 length+=dt*215;const [x,y]=tip();
 const i=items.findIndex(o=>Math.hypot(o.x-x,o.y-y)<=o.r+3);
 if(i>=0){held=items.splice(i,1)[0];phase="back";beep(520)}
 else if(x<6||x>474||y>294)phase="back";
 }else if(phase==="back"){
 length-=dt*(held?types[held.type][2]:245);
 if(length<=22){
 length=22;phase="swing";
 if(held){
 const value=types[held.type][0];score+=value;toast={value,life:1};held=null;beep(880);
 if(score>best){best=score;updateBest();try{localStorage.cloudMineBest=best}catch{}}
 }
 }
 }
 if(score>=target)mode="won";
 else if(!time||(!items.length&&!held))mode="lost";
}
function draw(t){
 scene(t);miner();const [x,y]=tip();
 line(240,87,x,y,"#291f28",2);line(240,87,x,y,"#edbb72");
 if(held)ore({...held,x,y},t);
 for(let side of [-1,1]){
 for(let [a,b,d,e] of [[0,-3,6,1],[6,1,4,6],[4,6,2,4]]){
 const p=(u,v)=>[x+side*u*Math.cos(angle)+v*Math.sin(angle),y-side*u*Math.sin(angle)+v*Math.cos(angle)];
 line(...p(a,b),...p(d,e),"#192734",3);line(...p(a,b),...p(d,e),"#d8edf0",1)
 }}
 items.forEach(o=>ore(o,t));
 for(let [left,w,txt,color] of [[8,80,"第 "+level+" / 5 关"],[142,196,"金币 "+score+"   /   目标 "+target,"#ffdc58"],[392,80,"剩余 "+Math.ceil(time)+" 秒",time<=10?"#ff8566":undefined]]){
 R(left,7,w,21,"#14283d");R(left+1,8,w-2,18,"#24455a");label(txt,left+w/2,21,11,color);
 }
 if(toast&&toast.life>0)label("+"+toast.value,260,49+toast.life*15,12,"#ffef68");
 if(mode==="ready"){R(143,276,194,20,"#211926ee");label("瞄准后点击或按空格 · 首钩开始计时",240,290,10,"#ffdf86")}
 if(["won","lost","paused"].includes(mode)){
 R(0,0,480,300,"#0a152990");R(124,107,232,86,"#ffca55");R(126,109,228,82,"#193449");
 label(mode==="paused"?"已暂停":mode==="lost"?"未达目标":level===5?"五关全部通关！":"开采成功！",240,135,18,"#ffdb62");
 label("金币 "+score+" / "+target,240,157,12);
 label(mode==="paused"?"按 P 或点击继续按钮":mode==="lost"?"点击重试本关":level===5?"点击重新挑战":"点击进入下一关",240,179,11);
 }
}
function pause(){
 if(mode==="play")mode="paused";else if(mode==="paused")mode="play";
 $("#pause").textContent=mode==="paused"?"继续":"暂停";
}
canvas.onpointerdown=e=>{if(e.button===0)action()};
$("#reset").onclick=()=>start(1);$("#pause").onclick=pause;
$("#sound").onclick=()=>{muted=!muted;$("#sound").textContent=muted?"声音 关":"声音 开";beep(600)};
window.onkeydown=e=>{
 if(e.repeat)return;
 if(e.code==="Space"||e.code==="ArrowDown"){e.preventDefault();action()}
 if(e.code==="ArrowUp"&&held)action();
 if(e.code==="KeyP")pause();
};
document.onvisibilitychange=()=>{if(document.hidden&&mode==="play")pause()};
start(1);
let last=0,clock=0;
function frame(now){
 let dt=Math.min(.08,(now-last)/1000);last=now;
 if(mode!=="paused")clock+=dt;
 while(dt>0){let step=Math.min(dt,1/120);tick(step);dt-=step}
 draw(clock);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
