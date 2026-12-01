const fs=require('fs'); const path=require('path');
const p=path.join(__dirname,'..','index.html');
let s=fs.readFileSync(p,'utf8');
const map=[['发光字','letters.html','看发光字工艺 →'],['形象墙','wall.html','看形象墙做法 →'],['灯箱导视','lightbox.html','看灯箱与导视 →'],['亮化工程','lighting.html','看亮化工程 →']];
let out=[];
for(const [name,url,label] of map){
  const i=s.indexOf('data-name="'+name+'"');
  if(i<0){out.push('miss '+name); continue;}
  const seg=s.slice(i, i+4000);
  const ghost=seg.match(/hero__ghost" href="[^"]+">[^<]*</);
  if(!ghost){out.push('nobtn '+name); continue;}
  s=s.slice(0,i)+seg.replace(ghost[0],'hero__ghost" href="'+url+'">'+label+'<')+s.slice(i+4000);
  out.push(name+' -> '+url);
}
fs.writeFileSync(p,s,'utf8'); console.log(out.join(' ; '));
