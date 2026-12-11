const regions=new Set(['AF','AS','EU','NA','OC','SA']);
export async function memorial(request,env,readBody){
  if(request.method==='GET'){
    const {results}=await env.DB.prepare('SELECT kind,region,COUNT(*) AS n FROM memorial_actions GROUP BY kind,region').all();
    const counts=Object.fromEntries([...regions].map(code=>[code,0]));
    let candles=0,total=0;
    for(const row of results){
      if(row.kind==='candle')candles=row.n;
      else{counts[row.region]=row.n;total+=row.n;}
    }
    return Response.json({candles,total,regions:counts});
  }
  const error=(message,status)=>Response.json({error:message},{status});
  if(request.method!=='POST')return error('方法不支持',405);
  if(request.headers.get('Origin')!==env.SITE_ORIGIN)return error('网站来源不匹配',403);
  if(!(await env.POST_LIMIT.limit({key:request.headers.get('CF-Connecting-IP')||'local'})).success)return error('提交较频繁，请稍后再试',429);
  const input=await readBody(request);
  if(!input||typeof input.id!=='string'||!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(input.id)||
    !(input.kind==='candle'||(input.kind==='petition'&&regions.has(input.region))))return error('请检查登记信息',400);
  const region=input.kind==='candle'?'':input.region;
  await env.DB.prepare('INSERT INTO memorial_actions(kind,browser_id,region) VALUES(?,?,?) ON CONFLICT(kind,browser_id) DO NOTHING').bind(input.kind,input.id,region).run();
  const saved=await env.DB.prepare('SELECT region FROM memorial_actions WHERE kind=? AND browser_id=?').bind(input.kind,input.id).first();
  return Response.json({ok:true,region:saved.region});
}
