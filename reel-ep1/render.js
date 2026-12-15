// usage: node render.js stills t1,t2,...  |  node render.js frames
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
const DUR=JSON.parse(fs.readFileSync(__dirname+'/dur.json','utf8'));
const FPS=30;
(async()=>{
  const mode=process.argv[2];
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:mode==='stills'?1:2});
  await p.addInitScript(d=>{window.DUR=d},DUR);
  await p.goto('file://'+__dirname+'/index.html');
  await p.evaluate(()=>document.fonts.ready);
  await p.waitForTimeout(1500);
  const total=await p.evaluate(()=>build());
  await p.waitForTimeout(800);
  if(mode==='stills'){
    const ts=process.argv[3].split(',').map(Number);
    fs.mkdirSync(__dirname+'/'+(process.env.SD||'stills'),{recursive:true});
    for(const t of ts){await p.evaluate(t=>render(t),t); await p.screenshot({path:`${__dirname}/${process.env.SD||'stills'}/t${String(t).padStart(6,'0')}.png`});}
    const info=await p.evaluate(()=>SCENES.map(s=>[s.id,+s.start.toFixed(2),+s.len.toFixed(2)]));
    console.log(JSON.stringify(info),total);
  } else {
    const dir=__dirname+'/frames'; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir);
    const W=await p.evaluate(()=>windows());
    const N=Math.ceil(total*FPS); const list=[]; let last=null, lastStart=0, n=0;
    const inW=t=>W.some(([a,b])=>t>=a&&t<=b);
    for(let f=0;f<N;f++){
      const t=f/FPS;
      if(last===null||inW(t)){
        if(last!==null) list.push([last,(f-lastStart)/FPS]);
        await p.evaluate(t=>render(t),t);
        const file=`${dir}/f${String(n++).padStart(5,'0')}.png`;
        await p.screenshot({path:file}); last=file; lastStart=f;
        if(n%100===0) console.log('frames',n,'t',t.toFixed(1));
      }
    }
    list.push([last,(N-lastStart)/FPS]);
    let txt='ffconcat version 1.0\n'; for(const [f,d] of list) txt+=`file '${f}'\nduration ${d.toFixed(5)}\n`; txt+=`file '${last}'\n`;
    fs.writeFileSync(__dirname+'/frames.txt',txt);
    const info=await p.evaluate(()=>SCENES.map(s=>[s.id,s.start,s.len]));
    fs.writeFileSync(__dirname+'/scenes.json',JSON.stringify(info));
    fs.writeFileSync(__dirname+'/gestures.json',JSON.stringify(await p.evaluate(()=>gestures())));
    console.log('unique frames',n,'total',total);
  }
  await b.close();
})();
