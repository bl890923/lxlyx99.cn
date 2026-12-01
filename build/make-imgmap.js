const fs=require('fs'),path=require('path');
const d=require('./crawl/data.json');
const skip=['1720368972420248','template/default','qrcode.php','nopic.png','1714402440839476','1708173916157344'];
const map={};
for(const k of Object.keys(d)){
  const v=d[k]; if(!v.imgs)continue;
  map[k]=v.imgs.map(u=>u.startsWith('//')?'https:'+u:u).filter(u=>!skip.some(s=>u.includes(s)));
}
fs.writeFileSync(path.join(__dirname,'imgmap.json'),JSON.stringify(map,null,1),'utf8');
for(const k of Object.keys(map))console.log(k,map[k].length);
