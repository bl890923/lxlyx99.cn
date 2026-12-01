const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'pages');
let total=0;
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.html'))){
  const p=path.join(dir,f); let s=fs.readFileSync(p,'utf8'), n=0, before=s;
  // 1. 标题内未闭合的 span：<span>文本</hN>
  s=s.replace(/<span>([^<>]*?)<\/(h[1-6])>/g,(m,a,b)=>{n++;return '<span>'+a+'</span></'+b+'>';});
  // 2. 多余的 </p> 紧跟 </li>
  s=s.replace(/<\/p><\/li>/g,()=>{n++;return '</li>';});
  // 3. 明确的个别错误
  s=s.replace('企业文化墙</p>',()=>{n++;return '企业文化墙</h3>';});
  s=s.replace('结构复查</h4>',()=>{n++;return '结构复查</h3>';});
  s=s.replace('亮度衰减</h4>',()=>{n++;return '亮度衰减</h3>';});
  if(s!==before){fs.writeFileSync(p,s,'utf8');console.log(f,'fixed',n);total+=n;}
}
console.log('total fixes',total);
