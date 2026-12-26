const vm=require("node:vm"),fs=require("node:fs");
const ui={getContext:()=>({fillRect(){},fillText(){}})};
vm.runInNewContext(fs.readFileSync("game.js","utf8")+`
for(let l=1;l<=5;l++){
 start(l);draw(1);
 console.log(level,items.length,items.reduce((s,o)=>s+types[o.type][0],0));
 for(let i=0;i<7300;i++){
 if(phase==="swing"&&items.some(o=>o.type!=="rock"&&Math.abs(angle-Math.atan2(o.x-240,o.y-88))<.012))action();
 if(held?.type==="rock")action();
 tick(1/120);
 if(mode==="won")break;
 }
 console.log(mode,score,time);
 if(mode!=="won")throw Error("level "+l);
}
start(1);action();pause();tick(1);if(time!==60)throw Error("pause");
pause();time=.001;tick(.01);if(mode!=="lost")throw Error("timeout");
`,{console,document:{querySelector:()=>ui},window:{},requestAnimationFrame(){}});
