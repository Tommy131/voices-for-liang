// Orthographic projection. Invert the projection per pixel to sample the land mask.
const rad=Math.PI/180;
export const areas=[
 ['NA','北美洲','North America',-100,40],['SA','南美洲','South America',-60,-18],
 ['EU','欧洲','Europe',20,54],['AF','非洲','Africa',20,4],
 ['AS','亚洲','Asia',92,38],['OC','大洋洲','Oceania',140,-25]
];
export function globe(canvas,onPick){
 const ctx=canvas.getContext('2d');
 if(!ctx)return {select(){},update(){}};
 const size=480,center=size/2,r=center-18;
 canvas.width=canvas.height=size;
 let longitude=-35,latitude=18,chosen='',counts={},points=[],drag=null,frame=0,mask;
 const image=new Image();
 image.onload=()=>{
   const temp=document.createElement('canvas');temp.width=image.width;temp.height=image.height;
   const tc=temp.getContext('2d');tc.drawImage(image,0,0);mask=tc.getImageData(0,0,image.width,image.height).data;schedule();
 };
 image.src=new URL('./land.png',import.meta.url);
 const pixels=ctx.createImageData(size,size);
 function draw(){
   frame=0;const tilt=latitude*rad,ct=Math.cos(tilt),st=Math.sin(tilt);
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
     const nx=(x-center)/r,ny=(center-y)/r,z2=1-nx*nx-ny*ny;
     if(z2<0)continue;
     const nz=Math.sqrt(z2),lat=Math.asin(ny*ct+nz*st)/rad;
     const lon=(longitude+Math.atan2(nx,nz*ct-ny*st)/rad+540)%360-180;
     const pos=4*(Math.floor((90-lat)/180*(image.height-1))*image.width+Math.floor((lon+180)/360*(image.width-1)));
     const land=mask?.[pos]>100,grid=Math.abs((lon+360+15)%30-15)<.32||Math.abs((lat+180+15)%30-15)<.32;
     const shade=.69+.31*Math.max(0,nz*.75-nx*.38+ny*.32);
     const idx=4*(x+y*size);
     pixels.data[idx]=(land?161:31)*shade+(grid?12:0);
     pixels.data[idx+1]=(land?165:60)*shade+(grid?14:0);
     pixels.data[idx+2]=(land?132:66)*shade+(grid?14:0);pixels.data[idx+3]=255;
   }
   ctx.putImageData(pixels,0,0);points=[];
   for(const [id,,,lon,lat] of areas){
     const delta=(lon-longitude)*rad,cl=Math.cos(lat*rad),sl=Math.sin(lat*rad);
     if(cl*Math.cos(delta)*ct+sl*st<=0)continue;
     const x=center+r*cl*Math.sin(delta),y=center-r*(sl*ct-cl*Math.cos(delta)*st);
     points.push({id,x,y});ctx.beginPath();ctx.arc(x,y,id===chosen?9:6,0,2*Math.PI);
     ctx.fillStyle=counts[id]?'#ffcd72':'#f6f2e7';ctx.fill();ctx.strokeStyle='#253b38';ctx.lineWidth=2;ctx.stroke();
     if(counts[id]){ctx.font='bold 17px sans-serif';ctx.lineWidth=4;ctx.strokeText(String(counts[id]),x+10,y);ctx.fillStyle='white';ctx.fillText(String(counts[id]),x+10,y);}
   }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
 function position(e){const rect=canvas.getBoundingClientRect();return [(e.clientX-rect.left)*size/rect.width,(e.clientY-rect.top)*size/rect.height];}
 canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,longitude,latitude};canvas.setPointerCapture(e.pointerId);};
 canvas.onpointermove=e=>{if(!drag)return;longitude=(drag.longitude-(e.clientX-drag.x)*.5)%360;latitude=Math.max(-85,Math.min(85,drag.latitude+(e.clientY-drag.y)*.45));schedule();};
 canvas.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6){const [x,y]=position(e);const hit=points.find(p=>Math.hypot(x-p.x,y-p.y)<20);if(hit)onPick(hit.id);}drag=null;};
 canvas.onpointercancel=()=>{drag=null;};schedule();
 return {select(id){chosen=id;const area=areas.find(a=>a[0]===id);if(area){longitude=area[3];latitude=area[4];}schedule();},update(data){counts=data;schedule();}};
}
