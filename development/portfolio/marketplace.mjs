import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const out='portfolio-output';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch();
try {
for(const [platform,width,height] of [['fiverr',1280,769],['upwork',1000,750]]) {
for(const [id,title] of [['checkout','Checkout QA'],['browser','Cross-browser Testing'],['report','Actionable Bug Reports']]) {
const page=await browser.newPage({viewport:{width,height}});
await page.setContent(`<style>*{box-sizing:border-box}body{margin:0;background:#10263d;color:white;font: bold 48px Arial;display:grid;place-items:center;height:100vh}main{width:85%;display:flex;align-items:center;gap:40px}h1{font-size:64px;line-height:1.1}small{font-size:24px;color:#8ed8cc}svg{width:42%;flex-shrink:0}</style><main><section><small>QA WORKSTATION</small><h1>${title}</h1><small>Synthetic demo</small></section><svg viewBox="0 0 300 260" aria-hidden="true"><rect x="10" y="10" width="280" height="240" rx="20" fill="#eaf4f5"/><path d="M45 75H255M45 130H255M45 185H255" stroke="#9ab6c2" stroke-width="12" stroke-linecap="round"/><path d="M55 70l12 12 22-25M55 125l12 12 22-25M55 180l12 12 22-25" stroke="#14665e" stroke-width="8" fill="none"/></svg></main>`);
const result=await page.evaluate(()=>({words:document.body.innerText.trim().split(/\\s+/).length,overflow:document.documentElement.scrollWidth>innerWidth||document.documentElement.scrollHeight>innerHeight}));
if(result.words>10||result.overflow)throw Error(JSON.stringify(result));
await page.screenshot({path:out+'/'+platform+'-'+id+'.png'});await page.close();
}
}
}finally{await browser.close()}
