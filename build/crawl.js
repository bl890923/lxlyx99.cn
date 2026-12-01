const https=require('https'), zlib=require('zlib'), fs=require('fs'), path=require('path');
const outDir=path.join(__dirname,'crawl'); if(!fs.existsSync(outDir))fs.mkdirSync(outDir);
const paths=['/','/jianjie/','/wenhua/','/zzjg/','/mtzp/','/xxq/','/fgz/','/jsz/','/sjz/','/dxzz/','/lhgc/','/jzlh/','/bsbp/','/pbzz/','/bszz/','/yssj/','/xchc/','/xcd/','/bgjys/','/stdzz/','/ftzz/','/zbzz/','/jmmp/','/hyk/','/wlyx/','/wzjs/','/xcxkf/','/gzhdj/','/dyjzdj/','/pages_35/','/yscm/','/yszz/','/yxzz/','/news/','/gongsi/','/hangye/','/huoban/','/contact/','/service/','/400/','/city.html','/jtzq/'];
function get(url){return new Promise((res,rej)=>{
  const req=https.get(url,{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64)','Accept-Encoding':'gzip, deflate, br','Accept':'text/html'}},r=>{
    let stream=r; const enc=r.headers['content-encoding'];
    if(enc==='gzip')stream=r.pipe(zlib.createGunzip()); else if(enc==='deflate')stream=r.pipe(zlib.inflate()); else if(enc==='br')stream=r.pipe(zlib.createBrotliDecompress());
    let buf=[]; stream.on('data',d=>buf.push(d)); stream.on('end',()=>res({status:r.statusCode,body:Buffer.concat(buf).toString('utf8')}));
  }); req.on('error',rej); req.setTimeout(20000,()=>req.destroy(new Error('timeout')));
});}
const decode=s=>s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&mdash;/g,'—').replace(/&ldquo;|&rdquo;/g,'“').replace(/&hellip;/g,'…');
const strip=s=>decode(s.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'')).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
(async()=>{
  const results={};
  for(const p of paths){
    const url='https://www.cdswgg.cn'+p;
    try{
      const {status,body}=await get(url);
      const title=(body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||['',''])[1];
      const desc=(body.match(/<meta[^>]+name=["']?description["']?[^>]+content=["']([^"']*)/i)||['',''])[1];
      const keyw=(body.match(/<meta[^>]+name=["']?keywords["']?[^>]+content=["']([^"']*)/i)||['',''])[1];
      const imgs=[...body.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(m=>m[1]).filter(s=>s.includes('img.shunking.cn'));
      const h1=[...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>strip(m[1])).filter(Boolean);
      const h2=[...body.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m=>strip(m[1])).filter(Boolean);
      const h3=[...body.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m=>strip(m[1])).filter(Boolean);
      const ps=[...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(m=>strip(m[1])).filter(t=>t.length>12&&!/^(Copyright|版权)/i.test(t));
      const lis=[...body.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(m=>strip(m[1])).filter(t=>t.length>6&&t.length<120);
      results[p]={url,status,title:strip(title),desc:decode(desc),keywords:decode(keyw),h1,h2,h3,ps:ps.slice(0,40),lis:lis.slice(0,60),imgs:imgs.slice(0,20)};
      console.log(p,status,'imgs',imgs.length,'ps',ps.length,'h2',h2.length);
    }catch(e){results[p]={url,error:e.message};console.log(p,'ERR',e.message);}
    await new Promise(r=>setTimeout(r,600));
  }
  fs.writeFileSync(path.join(outDir,'data.json'),JSON.stringify(results,null,1),'utf8');
})();
