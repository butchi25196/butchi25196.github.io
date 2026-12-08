/* Chụp ảnh xem trước cho mọi bài trong js/lessons-data.js (README mục 11).
   Cách chạy (Node 20+):  npm i playwright sharp && node tools/chup-anh-bai-hoc.mjs assets/thumbs/lessons [batDau:ketThuc] [rong]
   Mỗi bài: mở ở khung 1280×800, chờ 1,8 s, tìm canvas/svg lớn nhất trong màn đầu (phần mô phỏng),
   cắt theo tỉ lệ 16:10 quanh nó (không có thì lấy cả màn đầu), thu về 480×300 WebP chất lượng 68.
   Tên ảnh: <lab>-<lớp>-<bài>[t].webp; danh sách ghi ở <thư mục ra>/_map.json. */
import { chromium } from 'playwright';
import { createRequire } from 'node:module'; const sharp=createRequire(import.meta.url)('sharp');
import fs from 'node:fs'; import path from 'node:path';
const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const OUT=process.argv[2]; const [S,E]=(process.argv[3]||'0:100000').split(':').map(Number); const W=+(process.argv[4]||480);
fs.mkdirSync(OUT,{recursive:true});
const t=fs.readFileSync(ROOT+'/js/lessons-data.js','utf8');
const L=JSON.parse(t.slice(t.indexOf('{',t.indexOf('HP_LESSONS')),t.lastIndexOf(';')));
const jobs=[]; const seen=new Set();
for (const lab of Object.keys(L)) for (const x of L[lab]) { let id=`${lab}-${x.lop}-${x.bai}${x.thucHanh?'t':''}`; let n=2; while(seen.has(id)) id=`${lab}-${x.lop}-${x.bai}${x.thucHanh?'t':''}-${n++}`; seen.add(id); jobs.push({id,path:x.path}); }
fs.writeFileSync(OUT+'/_map.json',JSON.stringify(jobs));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:1,reducedMotion:'no-preference'});
await ctx.route('**/*',async r=>{const u=new URL(r.request().url());
  if(u.host==='hp.test'){const p=path.join(ROOT,decodeURIComponent(u.pathname)); if(fs.existsSync(p)&&fs.statSync(p).isFile()) return r.fulfill({body:fs.readFileSync(p),contentType:types[path.extname(p)]||'application/octet-stream'}); return r.fulfill({status:404,body:''});}
  if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)) return r.continue().catch(()=>r.abort());
  return r.abort();});
const fails=[];
for (const j of jobs.slice(S,E)) {
  const pg=await ctx.newPage(); const errs=[];
  pg.on('pageerror',e=>errs.push(e.message.slice(0,100)));
  try{
    await pg.goto('http://hp.test/modules/hpedulearn/'+j.path.split('/').map(encodeURIComponent).join('/'),{waitUntil:'load',timeout:20000});
    await pg.addStyleTag({content:'.hp-home,[class*="ve-trang-chu"],#hpev-home{display:none!important}'}).catch(()=>{});
    await pg.waitForTimeout(1800);
    const box=await pg.evaluate(()=>{let best=null,ba=0;
      for(const el of document.querySelectorAll('canvas,svg')){const r=el.getBoundingClientRect();
        if(r.top>=800||r.bottom<=0||r.width<220||r.height<140) continue;
        const w=Math.min(r.right,1280)-Math.max(r.left,0), h=Math.min(r.bottom,800)-Math.max(r.top,0); const a=w*h;
        if(a>ba){ba=a;best={x:Math.max(r.left,0),y:Math.max(r.top,0),width:w,height:h};}}
      return ba>60000?best:null;});
    let png;
    if(box){ // mở rộng vùng cắt về tỉ lệ 16:10 quanh phần mô phỏng
      let {x,y,width:w,height:h}=box; const tw=Math.max(w,h*1.6), th=tw/1.6;
      x=Math.max(0,Math.min(1280-tw,x-(tw-w)/2)); y=Math.max(0,Math.min(800-th,y-(th-h)/2));
      png=await pg.screenshot({type:'png',clip:{x,y,width:Math.min(tw,1280),height:Math.min(th,800)}});
    } else png=await pg.screenshot({type:'png',clip:{x:0,y:0,width:1280,height:800}});
    j.mode=box?'sim':'page';
    await sharp(png).resize(W,Math.round(W*10/16),{fit:'cover',position:'top'}).webp({quality:68,effort:6}).toFile(`${OUT}/${j.id}.webp`);
    if(errs.length) fails.push([j.id,errs[0]]);
  }catch(e){fails.push([j.id,'FAIL '+e.message.slice(0,80)]);}
  await pg.close();
}
await b.close();
fs.writeFileSync(OUT+'/_map.json',JSON.stringify(jobs));console.log('modes',JSON.stringify(jobs.reduce((a,j)=>(a[j.mode]=(a[j.mode]||0)+1,a),{})));console.log('done',E-S,'errors',fails.length,JSON.stringify(fails.slice(0,10)));
