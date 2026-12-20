import { writeFile, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, resolve, sep, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderDocument, pages } from './content.mjs';
const root=dirname(fileURLToPath(import.meta.url));
if(!process.env.PLAYWRIGHT_BROWSERS_PATH){
 const {existsSync}=await import('node:fs');
 const cache=resolve(root,'../../../.reference/browser-cache');
 if(existsSync(cache))process.env.PLAYWRIGHT_BROWSERS_PATH=cache;
}
let pw;
try { pw=await import('playwright'); }
catch { pw=await import(pathToFileURL(resolve(root,'../../../.reference/qa-tools/node_modules/playwright/index.mjs')).href); }
await writeFile(resolve(root,'index.html'),renderDocument());
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.ttf':'font/ttf'};
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await pw.chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1000,height:1300},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 await page.goto(`http://127.0.0.1:${server.address().port}/`,{waitUntil:'networkidle'});
 await page.emulateMedia({media:'print'});
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
 const report=await page.evaluate(()=>[...document.querySelectorAll('.page')].map((p,i)=>{
  const body=p.querySelector('.page-content').getBoundingClientRect(),foot=p.querySelector('footer').getBoundingClientRect();
  const bad=[...p.querySelectorAll('img')].filter(i=>!i.naturalWidth);
  return {page:i+1,id:p.id,contentBottom:body.bottom-p.getBoundingClientRect().top,footerTop:foot.top-p.getBoundingClientRect().top,overflow:body.bottom>foot.top-12,brokenImages:bad.length};
 }));
 const anchors=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>({href:a.getAttribute('href'),valid:!!document.getElementById(a.hash.slice(1))})));
 await page.locator('#projects a[href="#simus"]').click();
 const navigation=await page.evaluate(()=>({hash:location.hash,targetTop:document.getElementById('simus').getBoundingClientRect().top}));
 await writeFile(resolve(root,'../layout-check.json'),JSON.stringify({pages:report,errors,anchors,navigation},null,2));
 if(errors.length||report.some(p=>p.overflow||p.brokenImages)||anchors.some(a=>!a.valid)||navigation.hash!=='#simus'||Math.abs(navigation.targetTop)>1)throw Error('Layout or link check failed; inspect layout-check.json');
 await page.pdf({path:resolve(root,'../손민경_프론트엔드_포트폴리오.pdf'),format:'A4',preferCSSPageSize:true,printBackground:true,displayHeaderFooter:false,tagged:true,outline:true});
 console.log(JSON.stringify({pages:pages.length,images:await page.locator('img').count(),result:'PDF generated; no content/footer overlap or missing images'}));
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
