const fs=require('fs'),path=require('path');
const site='C:/Users/赵保路/Doubao/chats/2026-11-28/new-chat/舜王广告官网';
const VOID=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const files=fs.readdirSync(site).filter(f=>f.endsWith('.html'));
let problems=[];
for(const f of files){
  const src=fs.readFileSync(path.join(site,f),'utf8');
  // strip comments, script, style
  let s=src.replace(/<!--[\s\S]*?-->/g,'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'');
  const re=/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g;
  let stack=[],m,lineAt=0,issues=[];
  let count=0;
  while((m=re.exec(s))){
    const closing=m[1]==='/',tag=m[2].toLowerCase(),self=m[4]==='/';
    if(VOID.has(tag)||self) continue;
    count++;
    if(!closing){stack.push({tag,idx:m.index});}
    else{
      if(stack.length&&stack[stack.length-1].tag===tag){stack.pop();}
      else{
        issues.push('close </'+tag+'> at char '+m.index+' expected </'+(stack.length?stack[stack.length-1].tag:'none')+'>');
        // try to recover: pop until match
        let k=stack.length-1; while(k>=0&&stack[k].tag!==tag)k--;
        if(k>=0) stack.length=k;
      }
      if(issues.length>6) break;
    }
  }
  if(stack.length) issues.push('unclosed: '+stack.map(x=>x.tag).join(','));
  if(issues.length) problems.push(f+': '+issues.join(' | '));
}
console.log(problems.length?problems.join('\n'):'TAG OK');
