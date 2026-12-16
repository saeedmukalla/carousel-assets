// node render.js stills t1,t2 | node render.js frames
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const mode=process.argv[2];const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:mode==='stills'?1:2});
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);
await p.evaluate(()=>render(0));await p.waitForFunction(()=>[...document.images].every(i=>i.complete));await p.waitForTimeout(800);
if(mode==='stills'){fs.mkdirSync(__dirname+'/stills',{recursive:true});
 for(const t of process.argv[3].split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.waitForTimeout(50);await p.screenshot({path:`${__dirname}/stills/t${t}.png`});}}
else{const dir=__dirname+'/frames';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
 const N=45*30;for(let f=0;f<N;f++){await p.evaluate(t=>render(t),f/30);await p.screenshot({path:`${dir}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});if(f%150===0)console.log('f',f);}}
await b.close();})();
