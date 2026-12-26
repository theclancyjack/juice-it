// Films the live demo, plain and juiced side by side, into media/hero.gif, web.gif and animation.gif.   Needs: playwright, ffmpeg.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),{spawnSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const root=path.join(__dirname,'..'),url='file://'+path.join(root,'docs/index.html'),DT=1/25,MP4=process.env.MP4;
const label=on=>{const e=document.createElement('div');e.textContent=on?'ON':'OFF';e.style.cssText=`position:absolute;left:12px;bottom:12px;z-index:9;font:900 15px/26px Arial;padding:0 13px;border-radius:13px;background:${on?'#e8432e':'#fff3d6'};color:${on?'#fff':'#2b1036'}`;document.getElementById('stage').append(e);
  let s=11;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
async function film(b,name,scene,seconds,step,ratio='800/560'){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),name)),pages=[];
  for(const on of [0,1]){const p=await b.newPage({viewport:{width:900,height:900},deviceScaleFactor:2});p.on('pageerror',e=>{console.error(e);process.exitCode=1});
    await p.goto(url+'?lang=en#'+scene);await p.addStyleTag({content:'.stage{width:470px!important;aspect-ratio:'+ratio+'!important;height:auto!important;border-radius:16px}'});await p.evaluate(label,on);
    await p.evaluate(([scene,on])=>{const d=__demo;d.manual();if(!on)for(const k in d.state[scene])d.state[scene][k]=false;d.sync();d.restart()},[scene,on]);pages.push(p)}
  await pages[0].waitForTimeout(400);
  for(let i=0;i<Math.round(seconds/DT);i++)await Promise.all(pages.map(async(p,on)=>{await step(p,i,on);await p.locator('#stage').screenshot({path:path.join(dir,`${on}_${String(i).padStart(4,'0')}.png`)})}));
  const inp=['-loglevel','error','-y','-framerate','25','-i',path.join(dir,'0_%04d.png'),'-framerate','25','-i',path.join(dir,'1_%04d.png')];
  const lay='[0]pad=iw+30:ih+40:20:20:0xffc933[l];[1]pad=iw+40:ih+40:20:20:0xffc933[r];[l][r]hstack';
  const out=path.join(root,'media',name+'.gif');
  let r=spawnSync('ffmpeg',[...inp,'-filter_complex',lay+',scale=900:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',out],{stdio:'inherit'});if(r.status)process.exitCode=1;
  if(MP4)spawnSync('ffmpeg',[...inp,'-filter_complex',lay+',scale=1920:-2,format=yuv420p','-c:v','libx264','-crf','17','-movflags','+faststart',path.join(MP4,name+'.mp4')],{stdio:'inherit'});
  fs.rmSync(dir,{recursive:true});for(const p of pages)await p.close();console.log(name,(fs.statSync(out).size/1024|0)+' KB');
}
const web=[[14,'p2'],[24,'p2'],[34,'p1'],[44,'p0'],[52,'p0'],[60,'p0'],[78,'order']];
(async()=>{const b=await chromium.launch(),want=process.argv.slice(2),go=n=>!want.length||want.includes(n);
  if(go('hero'))await film(b,'hero','game',8,(p)=>p.evaluate(dt=>{__demo.step(dt/2);__demo.step(dt/2)},DT));
  if(go('animation'))await film(b,'animation','anim',4.6,(p,i)=>p.evaluate(t=>__demo.seek(t),i*DT));
  if(go('web'))await film(b,'web','web',4.6,(p,i)=>p.evaluate(([i,web,ms])=>{
    let m=document.getElementById('cur');const st=document.getElementById('stage');
    if(!m){const T=setTimeout;window.setTimeout=(f,ms)=>ms>1000?0:T(f,ms);m=document.createElement('div');m.id='cur';m.style.cssText='position:absolute;z-index:8;width:22px;height:22px;margin:-11px;border-radius:50%;border:3px solid #2b1036;background:#fff;left:50%;top:92%';st.append(m);m.x=235;m.y=300}
    for(const a of document.getAnimations()){if(a.playState!=='paused')a.pause();const end=a.effect.getComputedTiming().endTime;const t=(a.currentTime||0)+ms;if(t>=end)a.finish();else a.currentTime=t}
    const n=web.find(w=>w[0]>=i)||web.at(-1),r=document.getElementById(n[1]).getBoundingClientRect(),s=st.getBoundingClientRect();
    m.x+=(r.left+r.width/2+8-s.left-m.x)*.35;m.y+=(r.top+r.height/2+8-s.top-m.y)*.35;m.style.left=m.x+'px';m.style.top=m.y+'px';
    dispatchEvent(new PointerEvent('pointermove',{clientX:m.x+s.left,clientY:m.y+s.top}));
    const hit=web.find(w=>w[0]===i);if(hit){const e=document.getElementById(hit[1]);e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));e.click();for(const a of document.getAnimations())a.pause()}
  },[i,web,DT*1000]),'800/690');
  await b.close()})();
