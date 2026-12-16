const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+__dirname+'/scenes.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
for(let i=0;i<3;i++){await p.evaluate(i=>show(i),i);await p.screenshot({path:`${__dirname}/s${i+1}.png`});}
await b.close();})();
