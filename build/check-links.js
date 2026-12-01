const fs=require('fs'),path=require('path');
const site='C:/Users/赵保路/Doubao/chats/2026-11-28/new-chat/舜王广告官网';
const files=fs.readdirSync(site).filter(f=>f.endsWith('.html'));
let bad=[],anchorsBad=[],imgBad=[],stats={hrefs:0,imgs:0};
const idsCache={};
function ids(f){ if(idsCache[f])return idsCache[f]; const s=fs.readFileSync(path.join(site,f),'utf8'); const set=new Set(); const re=/\sid="([^"]+)"/g; let m; while((m=re.exec(s)))set.add(m[1]); return idsCache[f]=set; }
for(const f of files){
  const s=fs.readFileSync(path.join(site,f),'utf8');
  // links
  const re=/<a\b[^>]*href="([^"]+)"/g; let m;
  while((m=re.exec(s))){
    stats.hrefs++;
    let h=m[1].trim();
    if(/^(https?:|tel:|mailto:|javascript:)/i.test(h)) continue;
    if(h==='') {bad.push(f+' empty href');continue;}
    const hash=h.indexOf('#'); const anchor=hash>=0?h.slice(hash+1):'';
    let filePart=hash>=0?h.slice(0,hash):h;
    filePart=filePart.split('?')[0];
    if(filePart===''){ // same-page anchor
      if(anchor && !ids(f).has(anchor)) anchorsBad.push(f+' -> #'+anchor);
      continue;
    }
    const target=path.join(site,filePart);
    if(!fs.existsSync(target)){bad.push(f+' -> '+h);continue;}
    if(anchor && filePart.endsWith('.html') && !ids(filePart).has(anchor)) anchorsBad.push(f+' -> '+h);
  }
  // images
  const ire=/<img\b[^>]*src="([^"]+)"/g;
  while((m=ire.exec(s))){stats.imgs++; const u=m[1]; if(/^https?:/i.test(u)) continue; const p=path.join(site,u); if(!fs.existsSync(p))imgBad.push(f+' -> '+u);}
  // css/js
  const cre=/<(?:link|script)\b[^>]*(?:href|src)="([^"]+)"/g;
  while((m=cre.exec(s))){const v=m[1]; if(/^https?:/.test(v))continue; if(!fs.existsSync(path.join(site,v)))bad.push(f+' asset -> '+v);}
}
console.log('files',files.length,'hrefs',stats.hrefs,'imgs',stats.imgs);
console.log('BROKEN LINKS:',bad.length?('\n'+bad.join('\n')):'none');
console.log('BAD ASSETS:',bad.length?'':'-');
console.log('ANCHOR ISSUES:',anchorsBad.length?('\n'+anchorsBad.join('\n')):'none');
console.log('IMG ISSUES:',imgBad.length?('\n'+imgBad.join('\n')):'none');

