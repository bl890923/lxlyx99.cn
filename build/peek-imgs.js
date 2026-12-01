const d=require('C:/Users/赵保路/Doubao/chats/2026-11-28/new-chat/舜王广告官网/build/crawl/data.json');
const skip=['1714402440839476','1708173916157344','template/default','qrcode.php','20240429/1714'];
for(const k of Object.keys(d)){
  const v=d[k]; if(!v.imgs)continue;
  const imgs=v.imgs.map(u=>u.startsWith('//')?'https:'+u:u).filter(u=>!skip.some(s=>u.includes(s)));
  console.log(k+'  ('+imgs.length+')');
  imgs.slice(0,10).forEach(u=>console.log('   '+u));
}
