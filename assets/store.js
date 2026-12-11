const prefix='voices-liang:v1:';
export function saveEntry(storage,id,fields){
  try {
    const data=JSON.stringify({schemaVersion:1,...fields});
    const key=prefix+id;
    if(storage.getItem(key)!==data) storage.setItem(key,data);
    return {ok:true};
  } catch {return {ok:false};}
}
export function readEntries(storage){
  try {
    const entries=[];
    for(let i=0;i<storage.length;i++){
      const key=storage.key(i);
      if(!key?.startsWith(prefix)) continue;
      const item=JSON.parse(storage.getItem(key));
      if(item?.schemaVersion===1) entries.push(item);
    }
    return {ok:true,entries};
  } catch {return {ok:false,entries:[]};}
}
