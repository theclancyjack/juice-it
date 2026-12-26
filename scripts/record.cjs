// Renders media/*.gif from scripts/clips.html.  Needs: playwright, ffmpeg.   node scripts/record.cjs [name ...]
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),{spawnSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const root=path.join(__dirname,'..'),FPS=25;
(async()=>{
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:400}});
  p.on('pageerror',e=>{console.error(e);process.exitCode=1});
  await p.goto('file://'+path.join(__dirname,'clips.html'));
  const all=await p.evaluate(()=>Object.fromEntries(Object.entries(CL).map(([k,v])=>[k,v.d])));
  const pick=process.argv.slice(2);
  for(const [k,d] of Object.entries(all)){
    if(pick.length&&!pick.includes(k))continue;
    const n=Math.round(d*FPS),dir=fs.mkdtempSync(path.join(os.tmpdir(),'clip-'));
    const frames=await p.evaluate(([k,n,f])=>Array.from({length:n},(_,i)=>{draw(k,i/f);return cv.toDataURL('image/png').slice(22)}),[k,n,FPS]);
    frames.forEach((s,i)=>fs.writeFileSync(path.join(dir,String(i).padStart(4,'0')+'.png'),Buffer.from(s,'base64')));
    const out=path.join(root,'media',k+'.gif');
    const r=spawnSync('ffmpeg',['-loglevel','error','-y','-framerate',FPS,'-i',path.join(dir,'%04d.png'),'-vf','scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',out],{stdio:'inherit'});
    if(r.status)process.exitCode=1;
    fs.rmSync(dir,{recursive:true});console.log(k,(fs.statSync(out).size/1024|0)+' KB');
  }
  await b.close();
})();
