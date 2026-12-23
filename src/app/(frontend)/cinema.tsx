'use client'

import { useEffect, useRef } from 'react'

const red = '#eb0028'
const clamp = (x: number) => Math.max(0, Math.min(1, x))
const ease = (x: number) => { const p = clamp(x); return p * p * (3 - 2 * p) }
const mix = (a: number, b: number, p: number) => a + (b - a) * p
function random(seed: number) {
  return () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296 }
}
const r = random(18)
const stars = Array.from({length: 780}, () => [r(), r(), r(), r()])
const particles = Array.from({length: 4600}, () => {
  let x = 0, y = 0
  do { x = r()*2-1; y = r()*2-1 } while (Math.min(Math.abs(x-y), Math.abs(x+y)) > .34)
  return {x,y,a:r()*Math.PI*2,d:r(),z:r(),s:r(), jitter:r()}
})
type C = CanvasRenderingContext2D

function polygon(c:C, points:number[], fill:string, stroke?:string) {
  c.beginPath(); c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2) c.lineTo(points[i],points[i+1])
  c.closePath(); c.fillStyle=fill; c.fill()
  if(stroke){ c.strokeStyle=stroke;c.stroke() }
}
function glow(c:C,x:number,y:number,rx:number,ry:number,stops:string[]) {
  c.save(); c.translate(x,y); c.scale(rx,ry)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color))
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function line(c:C, points:number[], stroke:string, width=1) {
  c.beginPath(); c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.strokeStyle=stroke;c.lineWidth=width;c.stroke()
}
function disk(c:C,x:number,y:number,s:number,color:string) {
  c.fillStyle=color;c.beginPath();c.arc(x,y,s,0,Math.PI*2);c.fill()
}
function sky(c:C,w:number,h:number,t:number,mobile=false) {
  c.fillStyle='#0a0a0a';c.fillRect(0,0,w,h)
  glow(c,w*.78+Math.sin(t*.12)*30,h*.77,w*.56,h*.72,['#400d16','#1d0c10','#1b080c00'])
  glow(c,w*.16,h*.97+Math.sin(t*.16)*24,w*.51,h*.38,['#2c2224','#180e10','#180e1000'])
  glow(c,w*.99,h*.21,w*.34,h*.46,['#261719','#130e10','#130e1000'])
  for(const [x,y,z,s] of stars.slice(0,mobile?310:780)) {
    const xx=((x*w+t*(1+z*4))%w+w)%w, yy=((y*h+t*(.2+z)*3)%h+h)%h
    c.globalAlpha=(.18+z*.62)*(.76+.24*Math.sin(t*(1+s*2)+x*80))
    c.fillStyle=z>.94?'#ff9aaa':'#fff'; c.fillRect(xx,yy,.5+z*1.15,.5+z*1.15)
    if(z>.985) { line(c,[xx-4,yy+.5,xx+5,yy+.5],'#ff9aaa65');line(c,[xx+.5,yy-4,xx+.5,yy+5],'#ff9aaa65') }
  }
  c.globalAlpha=1
}
function craft(c:C,x:number,y:number,size:number,angle:number,type:number,fire=0,t=0) {
  c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
  if(fire>0){
    const flame=1.4+Math.sin(t*45)*.22
    glow(c,0,.8,.7,1.25,['#fff','#eb0028bb','#eb002800'])
    polygon(c,[-.17,.4,.16,.4,.12,.73,0,flame,-.1,.74],red)
    polygon(c,[-.08,.4,.08,.4,0,flame*.7],'#fff')
  }
  polygon(c,[-.13,-.12,-.22,-.02,type===2?-.76:-.49,.34,-.2,.3,-.17,.48,0,.42,.17,.48,.2,.3,type===2?.76:.49,.34,.22,-.02,.13,-.12],type===0?'#8c1528':'#bfb2b4','#ff8b9d')
  polygon(c,[0,-.73,.12,-.52,.19,-.24,.17,.39,0,.48,-.17,.39,-.19,-.24,-.12,-.52],'#fdf0f2')
  polygon(c,[0,-.73,.12,-.52,.19,-.24,.17,.39,0,.48],'#a53346')
  disk(c,0,-.15,.09,'#260910')
  c.restore()
}
function bird(c:C,x:number,y:number,s:number,t:number) {
  const flap=Math.sin(t)*s*.65
  line(c,[x-s,y-flap,x-s*.48,y-s*.18,x,y,x+s*.48,y-s*.18,x+s,y-flap],'#ffc4cd',Math.max(1,s*.055))
}
function landscape(c:C,t:number) {
  c.fillStyle='#2a0c15';c.fillRect(0,0,1000,650)
  glow(c,525,320,590,420,['#a84053','#551320','#2a0c1500'])
  polygon(c,[0,388,128,249,222,290,333,183,467,324,567,298,699,190,828,292,1000,211,1000,650,0,650],'#591727')
  polygon(c,[0,367,121,321,250,396,397,330,545,425,753,354,873,321,1000,371,1000,650,0,650],'#2a0d16')
  polygon(c,[0,500,370,442,578,429,731,449,534,486,666,518,1000,550,1000,650,0,650],'#8a2a3e')
  for(let i=0;i<26;i++){
    const yy=458+i*7
    const xx=490+Math.sin(i*.22+t*.55)*55
    line(c,[xx-i*15,yy,xx+i*14+25,yy-2],i%5===0?'#ff9baa90':'#ffc2cb42',1+i*.07)
  }
  for(let i=0;i<70;i++){
    const x=i*15, y=650-(Math.sin(i*.4)+1)*11
    line(c,[x,y,x+2,y-12,x+Math.sin(i+t*2)*8,y-24-(i%8)*3],i%2?'#360e18':'#501422',2.5)
  }
  for(let i=0;i<6;i++)bird(c,((i*58+t*29)%1080)+130,199+Math.sin(i)*34,11+(i%3)*4,t*3+i)
}
function city(c:C,t:number) {
  c.fillStyle='#241016';c.fillRect(0,0,1000,650)
  glow(c,510,430,550,400,['#922139','#45141e','#24101600'])
  const rand=random(324)
  for(let row=0;row<3;row++){
    const base=457+row*29
    for(let x=-10;x<1000;){
      const bw=22+rand()*57, bh=35+rand()*(170+row*32)
      c.fillStyle=['#431821','#270e16','#17090d'][row];c.fillRect(x,base-bh,bw, bh)
      line(c,[x,base-bh,x+bw,base-bh],'#ff78885c',1)
      if(rand()>.6)line(c,[x+bw*.65,base-bh,x+bw*.65,base-bh-21],'#bd6371')
      for(let wx=x+6;wx<x+bw-4;wx+=9)for(let wy=base-bh+9;wy<base-9;wy+=12){
        const k=rand()
        if(k>.35){c.fillStyle=k>.92?'#ffd8de':'#7a3947';c.fillRect(wx,wy,3,4)}
      }
      x+=bw+5+rand()*6
    }
  }
  c.fillStyle='#170b0f';c.fillRect(0,530,1000,120)
  for(let i=0;i<22;i++)line(c,[i*49,577,i*49+23,577],'#61303a',2)
  for(let i=0;i<7;i++){
    const x=(i*171+t*(i%2?68:42))%1060-30, y=i%2?592:550
    polygon(c,[x,y,x+8,y-9,x+36,y-9,x+46,y,x+46,y+7,x,y+7],i%2?'#8f1128':'#582632')
    line(c,[x+39,y+2,x+47,y+2],'#ffc7d0',2)
  }
  for(let i=0;i<15;i++){
    const x=(i*82+t*(i%2?14:23))%1020, y=522+Math.sin(i)*4
    disk(c,x,y-13,2.6,'#d98796')
    line(c,[x,y-9,x,y-3,x+Math.sin(t*6+i)*4,y+4],'#c77886',2)
    line(c,[x,y-3,x-Math.sin(t*6+i)*4,y+4],'#9d4a5a',2)
  }
}
function sunset(c:C,t:number,triangle=false) {
  c.fillStyle='#2b0b13';c.fillRect(0,0,1000,650)
  glow(c,568,364,526,400,['#f16c7e','#8f1a32','#2b0b1300'])
  if(triangle)polygon(c,[550,165,730,456,370,456],'#fff1f3')
  else {
    const g=c.createLinearGradient(0,245,0,450)
    g.addColorStop(0,'#fff');g.addColorStop(.58,'#ffbdc6');g.addColorStop(1,'#eb0028')
    c.fillStyle=g;c.beginPath();c.arc(568,357,107,0,Math.PI*2);c.fill()
  }
  polygon(c,[0,492,127,435,241,486,371,462,489,494,632,475,772,439,875,461,1000,413,1000,650,0,650],'#4b0f1d')
  for(let i=0;i<14;i++)line(c,[350-i*19,500+i*6,831-i*11+Math.sin(t+i)*18,500+i*6],'#ff859548',1.5)
  polygon(c,[0,650,0,595,198,565,365,554,438,526,504,529,579,558,695,583,809,650],'#10080a')
  disk(c,484,439,15,'#0a0708')
  polygon(c,[474,453,489,453,505,481,504,497,531,489,544,496,570,526,557,537,529,514,512,523,471,530,460,507,463,476],'#0a0708')
  line(c,[475,468,490,493,521,501],'#351019',5)
}
let shape: Path2D | undefined

function mark(c:C,x:number,y:number,scale:number,t:number,reveal=1) {
  if(reveal<=0)return
  const xPath=shape ??= new Path2D('M-1 -1H-.55L0 -.38 .55 -1H1L.33 0 1 1H.55L0 .38 -.55 1H-1L-.33 0Z')
  c.save();c.translate(x,y);c.scale(scale,scale)
  c.globalAlpha=reveal
  c.lineWidth=.008
  for(let d=8;d>=1;d--){
    c.save();c.translate(d*.011,d*.013);c.fillStyle=d%2?'#37101a':'#590d1d';c.strokeStyle='#78132a';c.fill(xPath);c.stroke(xPath);c.restore()
  }
  for(let i=0;i<4;i++){
    const a=ease(reveal*1.64-i*.20)
    if(a<=0)continue
    c.save();c.scale(1-i*.205,1-i*.205);c.clip(xPath);c.globalAlpha=a*reveal
    c.save();c.scale(.002,.00308);c.translate(-500,-325)
    if(i===0){
      sky(c,1000,650,t)
      glow(c,740,274,410,410,['#971832','#3d1322','#17080e00'])
      c.lineWidth=1
      for(let j=0;j<7;j++)line(c,[710+j*20,240,932+j*6,30],'#ff8b9e44')
      craft(c,116,64,51,-.48,1);craft(c,885,69,50,.52,0);craft(c,106,594,42,-1.06,2);craft(c,882,577,38,1.15,2)
    } else if(i===1) landscape(c,t)
    else if(i===2)city(c,t)
    else sunset(c,t,true)
    c.restore()
    c.strokeStyle=['#ff5974','#ff9aaa','#de294a','#ff9aaa'][i];c.lineWidth=.024;c.stroke(xPath);c.restore()
  }
  c.restore()
}

export function Cinema({scene, onFrame, onEnd}:{scene: 'intro'|'space'|'nature'|'city'|'sun'|'mark'; onFrame?:(time:number)=>void;onEnd?:()=>void}) {
  const ref=useRef<HTMLCanvasElement>(null)
  const callbacks=useRef({onFrame,onEnd})
  useEffect(()=>{callbacks.current={onFrame,onEnd}},[onFrame,onEnd])
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas?.getContext('2d')
    if(!canvas || !ctx) return
    const c=ctx
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const small=matchMedia('(max-width: 767px)')
    const start=performance.now()
    let w=1,h=1,frame=0,last=0,done=false
    function paint(now:number){
      if(!canvas)return
      const intro=scene==='intro', mobile=small.matches
      const t=(now-start)/1000
      if(intro && (t>=8 || (reduced.matches && t>=1.85))){
        if(!done){done=true;callbacks.current.onEnd?.()}return
      }
      const clock=reduced.matches?0:t
      if(intro)callbacks.current.onFrame?.(reduced.matches?5+ease(t/.5):t)
      if(scene==='space'||intro)sky(c,w,h,clock+(intro?ease((clock-7.12)/.86)*48:0),mobile)
      else if(scene!=='mark'){
        c.save()
        const fit=Math.max(w/1000,h/650)
        c.translate((w-1000*fit)/2,(h-650*fit)/2);c.scale(fit,fit)
        if(scene==='nature')landscape(c,clock)
        if(scene==='city')city(c,clock)
        if(scene==='sun')sunset(c,clock)
        c.restore()
      }
      if(scene==='mark'){c.clearRect(0,0,w,h);mark(c,w*.475,h*.47,Math.min(w*.40,h*.40),clock);return}
      if(intro){
        const a=reduced.matches?5.8:t
        const slide=ease((a-4.5)/.5), launch=clamp((a-7.04)/.96)**2
        const x=w*(.5-(mobile?0:.195)*slide)
        const sz=Math.min(h*(mobile?.225:.27),w*(mobile?.32:.21))
        const y=h*(.5-(mobile?.155:0)*slide)-h*.72*launch
        const reveal=ease(a-3.5)
        glow(c,x,y,Math.max(40,sz*1.45),Math.max(40,sz*1.35),[a<2.5?'#ab102c99':'#6a142f77','#4b101c54','#330a1500'])
        if(a>=3.5){
          if(a>4.5 && a<5)mark(c,x+25,y,sz,clock,.16*Math.sin((a-4.5)*Math.PI*2))
          mark(c,x,y,sz,clock,reveal)
        }
        if(a<4.47){
          const spread=a<.5?0:a<1.5?Math.sin((a-.5)*Math.PI/2):Math.cos(clamp(a-1.5)*Math.PI/2)**2
          const morph=ease(a-2.5)
          const count=mobile?3000:4600
          c.globalCompositeOperation='lighter'
          for(let i=0;i<count;i++){
            const p=particles[i], depth=(.07+p.d*.93)*(1+p.z*.78)
            const radius=spread*Math.max(w,h)*depth*.77+Math.pow(p.d,4)*(a<.5?sz*.31:sz*.1)
            const ca=Math.cos(p.a), sa=Math.sin(p.a), fuzz=(1-morph)*p.jitter*14
            const px=x+mix(ca*radius,p.x*sz+ca*fuzz,morph), py=y+mix(sa*radius,p.y*sz+sa*fuzz,morph)
            const peak=a<.5?ease(a/.36)*(.14+p.d*.36):.42+p.s*.56
            const tw=.67+.33*Math.sin(p.jitter*55+clock*(3+p.z*7))
            c.globalAlpha=peak*tw*(1-reveal)*(.35+p.s*.65)
            c.fillStyle=(a>=2.28 && (p.z>.79 || (a<2.7 && p.d<.35)))?'#fff5f7':p.z>.53?'#ff5a76':red
            const trail=spread*(2+p.z*26)
            if(trail>3 && !mobile && i%2===0)line(c,[px-ca*trail,py-sa*trail,px,py],c.fillStyle,.55+p.s*.9)
            c.fillRect(px,py,.55+p.s*1.65+spread*p.z,.55+p.s*1.65)
          }
          c.globalAlpha=1;c.globalCompositeOperation='source-over'
        }
        if(a<2.68){
          const core=(a<.5?ease(a/.36):ease((a-2)/.5)*(1-ease((a-2.5)/.18)))
          if(core>0){
            glow(c,x,y,9+core*61,9+core*61,[a>2?'#fff':'#ffbbc7','#ff486799','#eb002846','#ff002800'])
            disk(c,x,y,2+core*6,a>2?'#fff':'#ff627d')
          }
        }
        if(a>=6.48){
          const approach=ease((a-6.48)/.56)
          craft(c,x+(1-approach)*sz*.65,y+sz+(1-approach)*h*.45,sz*.20,0,a>7.04?0:1,a>7.04?1:0,a)
        }
      }
      if(!reduced.matches || intro)frame=requestAnimationFrame(draw)
    }
    function draw(now:number){ if(now-last<27 && small.matches){frame=requestAnimationFrame(draw);return} last=now;paint(now) }
    function resize(){
      if(!canvas || done)return
      const rect=canvas.getBoundingClientRect(), dpr=Math.min(devicePixelRatio,small.matches?1.3:1.7)
      w=Math.max(rect.width,1);h=Math.max(rect.height,1);canvas.width=w*dpr;canvas.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0)
      cancelAnimationFrame(frame);paint(performance.now())
    }
    const observer=new ResizeObserver(resize)
    observer.observe(canvas); reduced.addEventListener('change',resize)
    resize()
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();reduced.removeEventListener('change',resize)}
  },[scene])
  return <canvas aria-hidden="true" ref={ref} className="pointer-events-none absolute inset-0 size-full" />
}
