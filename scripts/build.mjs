import {mkdir,cp,copyFile,writeFile} from 'node:fs/promises';
const origin=process.env.API_ORIGIN ? new URL(process.env.API_ORIGIN) : null;
if(origin && (origin.protocol!=='https:'||origin.origin!==process.env.API_ORIGIN))throw new Error('API_ORIGIN 必须为 HTTPS 来源，结尾不含斜杠');
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true});
for(const name of ['index.html','review.html'])await copyFile(name,'dist/'+name);
await writeFile('dist/assets/config.js','export const apiOrigin='+JSON.stringify(origin?.origin ?? '')+';\n');
