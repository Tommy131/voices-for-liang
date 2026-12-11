import {mkdir,cp,copyFile,writeFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
await mkdir('.preview',{recursive:true});
await cp('assets','.preview/assets',{recursive:true});
for(const name of ['index.html','review.html'])await copyFile(name,'.preview/'+name);
try{
  await writeFile('.dev.vars','ADMIN_TOKEN='+randomBytes(32).toString('hex'),{flag:'wx',mode:0o600});
}catch(error){if(error.code!=='EEXIST')throw error;}
console.log('本地静态站点在 .preview，审核密钥在 .dev.vars。');
