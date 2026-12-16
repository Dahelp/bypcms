// One reversible timeline. Measurements run only when the stage resizes.
export function startAssembly(root:HTMLElement,i:number,en:boolean,autoplay:boolean){
const $=(s:string)=>root.querySelector<HTMLElement>(s)!
const clock=$('#clock') as HTMLInputElement,play=$('.play'),prints=Array.from(root.querySelectorAll<HTMLButtonElement>('.photos button')),slices=Array.from(root.querySelectorAll<HTMLElement>('.slices>div')),reduce=matchMedia('(prefers-reduced-motion:reduce)'),mobile=matchMedia('(max-width:767px)')
let position=8000,active=false,frame=0,lastTime=0,settled=-1
const clamp=(x:number)=>Math.max(0,Math.min(x,1)),progress=(a:number,b:number)=>clamp((position-a)/(b-a)),smooth=(a:number,b:number)=>{const x=progress(a,b);return x*x*(3-2*x)},ease=(a:number,b:number)=>1-Math.pow(1-progress(a,b),4)
const fly=$('.flight')
let geom:ReturnType<typeof measure>
function measure(){
 const scene=$('.scene'),card=prints[i],img=card.firstElementChild as HTMLElement
 const x=card.offsetLeft+$('.photos').offsetLeft-scene.offsetLeft+card.offsetWidth/2
 const y=card.offsetTop+$('.photos').offsetTop-scene.offsetTop+card.offsetHeight/2
 const w=scene.offsetWidth,h=scene.offsetHeight
 return {x,y,w,h,dx:card.offsetWidth,dy:card.offsetHeight,pw:img.offsetWidth,ph:img.offsetHeight}
}
function paint(ms:number){
 position=Math.max(0,Math.min(8000,ms));clock.value=String(position)
 clock.style.setProperty('--pos',position/80+'%')
 $('#time').textContent='0:0'+Math.floor(position/1000)
 const step=en?(position<1800?'Grid':position<4000?'Cover':position<6960?'Copy':position<8000?'Layout':'Complete'):position<1800?'Сетка':position<4000?'Обложка':position<6960?'Текст':position<8000?'Вёрстка':'Сайт готов'
 $('#step').textContent=step;clock.setAttribute('aria-valuetext',step+', '+Math.round(position/80)+'%')
 const lift=smooth(1220,2350),land=smooth(3020,4310),expand=smooth(2940,3930),exit=smooth(3300,4600),grid=1-smooth(3500,5140)
 $('.wire').style.opacity=String(grid)
 $('.wire').style.transform='scaleX('+(0.05+.95*ease(0,1220))+')'
 slices.forEach((b,j)=>{
 const join=ease(80+j*112,1510+j*90), offset=(j%2?1:-1)
 b.style.transform='perspective(900px) rotateY('+(Math.sin(join*Math.PI)*(j-2)*12)+'deg) translate3d('+((j-2)*(1-join)*38)+'%,'+((1-join)*offset*80)+'%,0)'
 b.style.opacity=String((.28+.72*join)*(1-.55*lift+.55*expand))
 b.style.filter=expand===1?'none':'saturate('+(0.2+expand*.8)+')'
 b.style.clipPath='inset(0 '+(grid*3)+'px 0 0)'})
 prints.forEach((b,j)=>{
 const enter=smooth(1040+j*145,2160+j*140),selected=j===i,v=enter*(1-(selected?land:exit))
 const t=(j-1),small=mobile.matches
 const dx=small?(1-j)*112+t*65:-320+t*128
 const dy=small?-150:-96*t
 b.style.zIndex=String(selected?5:3-j)
 b.style.transform='translate3d('+(dx*v)+'%,'+(dy*v-(selected?26:0)*smooth(2400,2960)*(1-land))+'%,0) rotate('+(t*6+2+v*(t*7-2))+'deg) scale('+(1+v*(small?.4:.52)+(selected?.43:0)*smooth(2360,2940)*(1-land))+')'
 b.style.opacity=String(selected?1:1-.53*smooth(2400,2990)*(1-exit))
 })
 if(position>2730&&position<4250){
  if(!geom)geom=measure()
  const {x,y,w,h,dx,dy,pw,ph}=geom,t=i-1,small=mobile.matches,z=smooth(2820,4030)
  const sx=x+(small?-47*t:-320+t*128)*dx/100
  const sy=y+((small?-150:-96*t)-26)*dy/100-(dy-ph)*.64
  fly.style.opacity=String(smooth(2730,3070)*(1-smooth(3790,4250)))
  const sw=pw*(small?1.83:1.95),sh=ph*(small?1.83:1.95)
  const scale=Math.max(sw/w,sh/h)
  fly.style.transform='translate3d('+((sx-w/2)*(1-z))+'px,'+((sy-h/2)*(1-z))+'px,0) rotate('+(t*13*(1-z))+'deg) scale('+(scale+(1-scale)*z)+')'
  fly.style.clipPath='inset('+((1-sh/h/scale)*50*(1-z))+'% '+((1-sw/w/scale)*50*(1-z))+'%)'
 }else fly.style.opacity=String(0)
 const type=progress(4250,6910),title=$('#result').getAttribute('aria-label')||''
 const letters=Array.from(title),n=Math.floor(letters.length*(type+.018*Math.sin(type*15)))
 const out=$('#result')
 if(settled!==n||out.textContent!==title){settled=n
 $('.written').textContent=letters.slice(0,n).join('')
 $('.pending').textContent=letters.slice(n).join('')}
 out.classList.toggle('typing',type>0&&type<1)
 out.style.opacity=String(smooth(4100,4380))
 $('.copy small').style.opacity=String(smooth(3600,4270))
 $('.copy>span').style.opacity=String(smooth(6830,7650))
 $('.copy>span').style.transform='translateY('+((1-ease(6780,7950))*18)+'px)'
 $('.mast').style.opacity=String(smooth(3190,3900))
 $('.mast').style.transform='translateY('+((1-ease(3100,4320))*-20)+'px)'
 $('.signature path').style.strokeDashoffset=String(1-smooth(350,1610))
 $('.lab').classList.toggle('ready',position===8000)
}
// A manual pause, seek or edit cancels any pending automatic playback.
let pending=false, inView=false
function pause(){
 pending=false
 active=false;cancelAnimationFrame(frame);play.textContent=position>=8000?(en?'Replay':'Повторить'):(en?'Play':'Смотреть');play.setAttribute('aria-label',position>=8000?(en?'Replay assembly':'Повторить сборку'):(en?'Play assembly':'Смотреть сборку'))
}
function tick(t:number){if(!active)return
 const dt=lastTime?Math.min(t-lastTime,100):0;lastTime=t;paint(position+dt)
 if(position>=8000)pause();else frame=requestAnimationFrame(tick)}
function run(){pause();active=true;play.textContent=en?'Pause':'Пауза';play.setAttribute('aria-label',en?'Pause':'Пауза');lastTime=0;frame=requestAnimationFrame(tick)}
function finish(){paint(8000);pause()}
play.onclick=()=>{if(active)return pause();if(position>=8000)paint(0);run()}
clock.oninput=()=>{paint(+clock.value);pause()}
clock.onpointerdown=pause
clock.onkeydown=event=>{
 const delta=event.shiftKey?1000:250
 const seek:Record<string,number>={
   ArrowRight:position+delta,ArrowUp:position+delta,
   ArrowLeft:position-delta,ArrowDown:position-delta,
   PageUp:position+1000,PageDown:position-1000,Home:0,End:8000
 }
 if(!Object.hasOwn(seek,event.key)||event.altKey||event.metaKey||event.ctrlKey)return
 event.preventDefault()
 paint(seek[event.key])
 pause()
}

const observer=new ResizeObserver(()=>{geom=measure();if(!active)paint(position)})
geom=measure()
observer.observe($('.scene'))
function replay(){if(reduce.matches)return finish();paint(0);run()}
function visibility(){
 if(document.hidden||!inView){
  if(active){pause();pending=true}
 }else if(pending&&!reduce.matches){
  if(position>=8000)paint(0)
  run()
 }
}
const threshold=0.25
const viewport=new IntersectionObserver(entries=>{
 const entry=entries[entries.length-1]
 inView=entry.isIntersecting&&entry.intersectionRatio>=threshold
 visibility()
},{threshold})
// Prepare the opening frame before the observer can start playback.
if(autoplay&&!reduce.matches){
 paint(0)
 pause()
 pending=true
}else finish()
viewport.observe($('.scene'))
document.addEventListener('visibilitychange',visibility)
reduce.addEventListener('change',finish)
return {finish,replay,dispose(){
 pending=false;active=false
 cancelAnimationFrame(frame);observer.disconnect();viewport.disconnect()
 document.removeEventListener('visibilitychange',visibility)
 reduce.removeEventListener('change',finish)
 clock.onkeydown=null
 play.onclick=clock.oninput=clock.onpointerdown=null
}}
}
