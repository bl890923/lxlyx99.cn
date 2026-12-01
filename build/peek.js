const d=require('C:/Users/赵保路/Doubao/chats/2026-11-28/new-chat/舜王广告官网/build/crawl/data.json');
for(const k of ['/','/mtzp/','/jianjie/','/wenhua/','/zzjg/','/service/','/contact/','/news/','/huoban/','/wlyx/','/yscm/','/city.html','/jtzq/','/400/','/bszz/']){
  const v=d[k]; if(!v||v.error){console.log(k,'ERR');continue;}
  console.log('\n==== '+k+' | '+v.title);
  console.log('DESC: '+v.desc+' | KW: '+v.keywords);
  console.log('H1: '+v.h1.join(' || '));
  console.log('H2: '+v.h2.join(' || '));
  console.log('PS: '+v.ps.slice(0,10).join('\n    '));
  console.log('LI: '+v.lis.slice(0,8).join(' / '));
  console.log('IMG(3): '+v.imgs.slice(0,3).join('\n         '));
}
