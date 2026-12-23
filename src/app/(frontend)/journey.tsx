'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Cinema } from './cinema'

const headings=['About','Theme','Speakers','Schedule','Venue','Sponsors','Team']
const speakers=[
  ['ananya','Ananya Rao','Neuroscientist, Placeholder Institute','The Quiet Algorithm'],
  ['marcus','Marcus Lee','Urban designer, Placeholder Studio','Designing for Slow Cities'],
  ['sofia','Sofia Mendes','Journalist and author, Placeholder Press','Why Trust Is a Public Good'],
  ['daniel','Daniel Okafor','Agricultural engineer, Placeholder Lab','Listening to the Soil'],
  ['elena','Elena Petrova','Robotics researcher, Placeholder Labs','The Unfinished Map'],
  ['tariq','Tariq Haddad','Architect and educator, Placeholder School','Rebuilding Without Walls'],
]
const team=[
  ['rohan','Rohan Iyer','Lead Organizer'],['maya','Maya Thomas','Curator'],
  ['jun','Jun Park','Design and Media Lead'],['liam','Liam O’Connor','Operations Lead'],
]
const schedule=[
  ['09:00 AM','Doors open','Check-in'],['10:00 AM','Ideas on stage','TEDx talks'],
  ['12:30 PM','Intermission','Lunch break'],['02:00 PM','On stage between ideas','Talks & performances'],
  ['06:00 PM','Closing remarks','End of event'],
]
const performances=[
  ['Spoken word','8 min'],['Classical piano','10 min'],['Contemporary dance','6 min'],['Live music','12 min'],['Visual poetry','5 min'],
]
const chapters=['Spark','Explosion','Gathering','Forming the X','Solidifying','Slide','Coming soon','Launch']
const ends=[.5,1.5,2.5,3.5,4.5,5,6,8]
const action='inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 border border-transparent bg-[#c90024] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a7001d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6b7f]'
const secondary='inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 border border-white/35 bg-black/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
const tag='font-mono text-xs font-semibold uppercase tracking-[.19em] text-[#ff9cab]'
const wrap='mx-auto w-[min(100%-2.5rem,1100px)]'
const headline='text-[clamp(2.25rem,5.8vw,4rem)] font-black leading-[1.02] tracking-[-.055em]'
const muted='text-[15px] leading-relaxed text-[#c9c3c4]'
const ticket='SJEC-2026-0042'

function Logo({large=false}:{large?:boolean}){
  return <span aria-label="TEDxSJEC" className={`inline-flex items-baseline whitespace-nowrap tracking-[-.085em] ${large?'text-[clamp(3.1rem,8.5vw,8.75rem)] leading-[.9]':'text-[1.65rem] leading-none'}`}><span className="font-black text-[#ff2449]">TED<span className="relative -top-[.12em] ml-[.04em] text-[.76em]">x</span></span><span className="ml-[.14em] font-light tracking-[-.065em] text-white">SJEC</span></span>
}
function Intro({finish}:{finish:()=>void}){
  const [time,setTime]=useState(0)
  const skip=useRef<HTMLButtonElement>(null)
  useEffect(()=>skip.current?.focus({preventScroll:true}),[])
  const index=Math.max(0,ends.findIndex(n=>time<n))
  const opacity=Math.max(0,Math.min(1,(time-5)*1.5,(7.72-time)*1.8))
  return <section aria-label="TEDxSJEC animated introduction" className="fixed inset-0 z-30 isolate overflow-hidden bg-[#0a0a0a]">
    <Cinema scene="intro" onFrame={setTime} onEnd={finish}/>
    <div className="pointer-events-none absolute inset-x-6 bottom-[4.8rem] top-[5.2rem] border border-white/12 sm:inset-x-10" aria-hidden="true">
      {['top-0 left-0 border-t border-l','top-0 right-0 border-t border-r','bottom-0 left-0 border-b border-l','bottom-0 right-0 border-b border-r'].map(p=><span key={p} className={`absolute size-4 border-[#ff6b7f]/80 ${p}`}/>)}
      <span className="absolute left-1/2 top-0 h-2 w-px bg-white/30"/><span className="absolute bottom-0 left-1/2 h-2 w-px bg-white/30"/>
    </div>
    <div className="absolute inset-x-6 top-4 flex h-12 items-center justify-between sm:inset-x-10">
      <div className="flex items-center gap-4"><Logo/><span className="hidden border-l border-white/25 pl-4 font-mono text-xs tracking-widest text-[#c7b9bd] sm:inline">TITLE SEQUENCE / 2026</span></div>
      <button ref={skip} className={secondary} onClick={finish}>Skip intro <span aria-hidden="true">↗</span></button>
    </div>
    <div className="absolute inset-x-0 top-[64%] px-6 text-center md:inset-x-auto md:left-[54%] md:top-1/2 md:-translate-y-1/2 md:text-left" style={{opacity}} aria-hidden={opacity===0}>
      <p className={`${tag} mb-4`}>Independently organized TEDx event</p><Logo large/>
      <p className="mt-3 text-[clamp(1.75rem,4.4vw,4.5rem)] font-black leading-none tracking-[-.055em]">Coming Soon</p>
    </div>
    <div className="absolute inset-x-6 bottom-0 flex h-[4.8rem] items-center justify-between gap-3 font-mono sm:inset-x-10">
      <div className="flex min-w-0 items-center gap-3 text-xs uppercase tracking-wider text-[#ddd1d4]"><span className="size-2 shrink-0 bg-[#ff2449] shadow-[0_0_12px_#eb0028]"/><span>{String(index+1).padStart(2,'0')} / {chapters[index]}</span></div>
      <div className="flex items-center gap-1.5" aria-hidden="true">{chapters.map((n,i)=><span key={n} className={`h-0.5 w-2 sm:w-5 ${index>=i?'bg-[#ff6b7f]':'bg-white/25'}`}/>)}</div>
      <span className="hidden text-xs text-[#ddd1d4] sm:block">{Math.min(time,8).toFixed(2)} / 08.00 S</span>
    </div>
  </section>
}
function Portrait({item}:{item:string[]}){
  const [failed,fail]=useState(false)
  return <li className="group border border-white/15 bg-[#121011]/90">
    <div className="relative grid aspect-[5/4] place-items-center overflow-hidden border-b border-white/15 bg-[#252224] text-5xl font-black text-white/80">
      <span aria-hidden="true">{item[1].split(' ').map(part=>part[0]).join('')}</span>
      {!failed&&<Image src={`/photos/${item[0]}.jpg`} alt={item[1]} fill sizes="(max-width: 640px) 80vw, 350px" className="object-cover grayscale" onError={()=>fail(true)} />}
    </div>
    <div className="p-5"><h3 className="text-xl font-bold">{item[1]}</h3><p className={muted}>{item[2]}</p>{item[3]&&<p className="mt-4 border-l-2 border-[#eb0028] pl-3 text-sm font-bold">“{item[3]}”</p>}</div>
  </li>
}
function Band({id,num,title,children}:{id:string;num:string;title:string;children:ReactNode}){
  return <section id={id} className="scroll-mt-24 border-t border-white/16 bg-[#0a0a0a]/70 py-14 md:py-22"><div className={wrap}><p className={`${tag} mb-4`}>{num} / {id}</p><h2 className={`${headline} mb-7`}>{title}</h2>{children}</div></section>
}
function Event({register,replay}:{register:()=>void;replay:()=>void}){
  const [menu,setMenu]=useState(false)
  const registerButton=(label='Register')=><button onClick={register} className={action}>{label}<span aria-hidden="true">↗</span></button>
  return <>
    <div className="pointer-events-none fixed inset-0"><Cinema scene="space"/></div>
    <header className="sticky top-0 z-10 border-b border-white/15 bg-[#0a0a0a]/95 backdrop-blur">
      <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-3`}>
        <a href="#home" className="inline-flex min-h-11 items-center" aria-label="TEDxSJEC home"><Logo/></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">{headings.map(h=><a className="inline-flex min-h-11 items-center text-sm font-medium text-[#e0d9db] hover:text-[#ff9cab]" key={h} href={`#${h.toLowerCase()}`}>{h}</a>)}</nav>
        <div className="flex gap-2"><button className={`${secondary} px-3 lg:hidden`} aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>{registerButton()}</div>
      </div>
      {menu&&<nav id="mobile-nav" aria-label="Mobile navigation" className={`${wrap} grid grid-cols-2 border-t border-white/20 py-3 lg:hidden`}>{headings.map(h=><a className="flex min-h-11 items-center text-sm" key={h} href={`#${h.toLowerCase()}`} onClick={()=>setMenu(false)}>{h}</a>)}</nav>}
    </header>
    <main id="home" className="relative">
      <section className={`${wrap} scroll-mt-24 pb-12 pt-12 md:pb-16 md:pt-19`}>
        <div className="relative isolate border-y border-white/20 pt-6 md:pt-7">
          <div className="flex items-center justify-between gap-4"><p className={tag}><span className="mr-2 inline-block size-1.5 bg-[#eb0028]"/> Independently organized · TEDx event</p><span className="hidden font-mono text-xs uppercase tracking-widest text-[#c9c3c4] sm:inline">SJEC / Edition 2026</span></div>
          <div className="grid items-center lg:grid-cols-[1.3fr_1fr]">
            <div className="relative z-1 pt-8 lg:pb-10">
              <h1 tabIndex={-1} data-screen-heading className="text-[clamp(3.1rem,10.3vw,8.6rem)] font-black leading-[.87] tracking-[-.085em]">Rethinking<br/><span className="text-[#ff2449]">Tomorrow<span className="text-[#ff9cab]">.</span></span></h1>
              <p className={`${muted} mt-6 max-w-md text-base`}>Our 2026 theme asks which ideas will shape the days ahead, and who gets to shape them. Twelve speakers, five performances and one stage.</p>
              <div className="mt-6 flex flex-wrap gap-3">{registerButton('Register now')}<a href="#speakers" className={secondary}>Meet the speakers <span aria-hidden="true">↓</span></a></div>
            </div>
            <div className="relative mx-auto mt-4 aspect-[1.26] w-full max-w-[440px] lg:mt-0" aria-hidden="true">
              <span className="absolute left-0 top-4 font-mono text-xs tracking-widest text-[#c9c3c4]">FIG. 01 / X</span>
              <div className="absolute inset-[10%] rounded-full border border-white/12"/><div className="absolute inset-[18%] rounded-full border border-dashed border-white/15"/>
              <div className="absolute inset-x-[6%] top-1/2 h-px bg-white/12"/><div className="absolute inset-y-[5%] left-1/2 w-px bg-white/12"/>
              <Cinema scene="mark"/><span className="absolute bottom-2 right-0 font-mono text-xs tracking-widest text-[#ff9cab]">FOUR WORLDS / ONE STAGE</span>
            </div>
          </div>
          <dl className="grid gap-4 border-t border-white/25 py-5 text-sm sm:grid-cols-3">{[['Date','Saturday, 14 March 2026'],['Time','9:00 AM – 6:00 PM'],['Venue','SJEC Auditorium']].map(([n,v])=><div key={n}><dt className={tag}>{n}</dt><dd className="mt-1 font-bold">{v}</dd></div>)}</dl>
        </div>
        <dl className="grid grid-cols-3 gap-3 pt-5">{[['Speakers','12'],['Performances','05'],['Seats','300']].map(([n,v])=><div key={n}><dt className="text-xs font-semibold uppercase text-[#d4cacc] sm:text-sm">{n}</dt><dd className="mt-1 text-3xl font-black sm:text-5xl">{v}</dd></div>)}</dl>
      </section>
      <Band id="about" num="01" title="Ideas worth sharing, locally.">
        <div className="grid gap-6 md:grid-cols-2"><p className="text-xl font-semibold leading-relaxed">TEDx is a program of local, self-organized events that bring people together to share a TED-like experience.</p><div><p className={muted}>TEDxSJEC is hosted by the SJEC community. Each short, focused talk is built to start a conversation that continues long after the lights go down.</p><a className="mt-3 inline-flex min-h-11 items-center underline decoration-[#ff6b7f] underline-offset-4" href="https://www.ted.com/about/programs-initiatives/tedx-program" target="_blank" rel="noreferrer">Explore the TEDx program ↗</a></div></div>
      </Band>
      <Band id="theme" num="02" title="Rethinking Tomorrow."><p className={`${muted} max-w-xl`}>Which ideas will shape the days ahead, and who gets to shape them? From nature to cities, and from the everyday to the extraordinary, our 2026 theme asks us to look again at what comes next.</p></Band>
      <Band id="speakers" num="03" title="Voices for tomorrow."><p className={muted}>Placeholder speaker lineup. Final names and talk titles will be announced soon.</p><ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{speakers.map(item=><Portrait key={item[0]} item={item}/>)}</ul></Band>
      <Band id="schedule" num="04" title="A day of ideas."><p className={muted}>Illustrative schedule. Times and lineup are subject to change.</p><ol className="mt-6 border-t border-white/40">{schedule.map(([time,name,type])=><li key={time} className="grid grid-cols-[6rem_1fr] gap-x-4 gap-y-1 border-b border-white/20 py-4 sm:grid-cols-[8rem_1fr_auto]"><time className={tag}>{time}</time><h3 className="font-bold">{name}</h3><span className={`${muted} col-start-2 sm:col-start-3`}>{type}</span></li>)}</ol>
        <div id="performances" className="mt-9 scroll-mt-24"><h3 className="mb-3 text-2xl font-bold">On stage between ideas.</h3><ul className="divide-y divide-white/15">{performances.map(([name,length])=><li key={name} className="flex justify-between gap-3 py-3 text-sm"><span>{name}</span><span className="text-[#c9c3c4]">{length}</span></li>)}</ul></div></Band>
      <Band id="venue" num="05" title="SJEC Auditorium."><p className={muted}>St Joseph Engineering College · Vamanjoor, Mangaluru</p><a className={`${secondary} mt-5`} href="https://www.google.com/maps/search/?api=1&query=St+Joseph+Engineering+College+Vamanjoor" target="_blank" rel="noreferrer">Find the venue ↗</a></Band>
      <Band id="sponsors" num="06" title="Our partners."><p className={muted}>Sponsors and community partners will be announced soon.</p></Band>
      <Band id="team" num="07" title="The people behind the stage."><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{team.map(item=><Portrait key={item[0]} item={item}/>)}</ul></Band>
      <section className="border-t-2 border-[#eb0028] bg-[#230b11]/90 py-14"><div className={`${wrap} flex flex-wrap items-center justify-between gap-5`}><h2 className={headline}>Be part of the next idea.</h2>{registerButton('Register now')}</div></section>
    </main>
    <footer className="relative border-t border-white/20 bg-[#0a0a0a] py-8"><div className={`${wrap} flex flex-wrap justify-between gap-5`}><div><Logo/><p className={`${muted} mt-3`}>This independent TEDx event is operated under license from TED.</p><p className={`${muted} mt-1`}>© 2026 TEDxSJEC</p></div><button className={`${secondary} self-start`} onClick={replay}>Replay intro ↺</button></div></footer>
  </>
}

const worlds={login:['nature','02','The living world'],form:['city','03','The built world'],ticket:['sun','04','The horizon']} as const
const fields=[
  ['name','Name','text','Avery Patel','name'],
  ['email','Email','email','avery@example.com','email'],
  ['phone','Phone','tel','+91 90000 00000','tel'],
  ['college','College','text','St Joseph Engineering College','organization'],
  ['branch','Year / Branch','text','2nd year / Computer Science','off'],
] as const
type Draft=Record<typeof fields[number][0],string>
const empty:Draft={name:'',email:'',phone:'',college:'',branch:''}
type Screen='event'|keyof typeof worlds
type Motion='bird'|'plane'|'vortex'|'fade'

function World({screen,children,back}:{screen:keyof typeof worlds;children:ReactNode;back:()=>void}){
  const [scene,n,title]=worlds[screen]
  return <div className="relative isolate flex min-h-dvh flex-col overflow-hidden">
    <div className="absolute inset-0 -z-10"><Cinema scene={scene}/><div className="absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-black/65"/></div>
    <header className="flex items-center justify-between gap-4 border-b border-white/15 bg-black/40 px-5 py-3 sm:px-10"><Logo/><button onClick={back} className={secondary}>← Event home</button></header>
    <main className={`mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-10 sm:px-10 ${screen==='ticket'?'justify-start':'justify-center'}`}>
      <div className="w-full max-w-[490px] border border-white/25 bg-[#0a0a0a]/90 p-6 shadow-[0_20px_90px_#000a] backdrop-blur-sm sm:p-9">
        <p className={`${tag} mb-4`}>{n} / {title}</p>
        {children}
      </div>
    </main>
    <footer className="flex flex-wrap justify-between gap-3 border-t border-white/15 bg-black/65 px-5 py-4 font-mono text-xs uppercase tracking-widest text-[#e2d8da] sm:px-10"><span>TEDxSJEC / Registration prototype</span><span>{n} / 04</span></footer>
  </div>
}
function Fold({motion}:{motion:Motion}){
  return <div aria-hidden="true" className={`ted-fold ted-${motion} pointer-events-none fixed inset-0 z-20 grid place-items-center`}>
    {(motion==='bird'||motion==='plane')&&<svg viewBox="0 0 200 125" className="ted-origami w-39 sm:w-55" fill="none">
      {motion==='bird'?<><path fill="#ff4e6b" d="M8 10l77 43 30 16L99 18l47 28 20-12 30 11-29 9-26 29-32 13-38 19 10-32z"/><path fill="#7a0014" d="M8 10l73 73 28 13-24-43zM99 18l16 51 26 14 5-37z"/><path fill="#fff1f3" d="M196 45l-30-11-20 12 21 8z"/></>:<><path fill="#ff4e6b" d="M8 46L195 9l-61 103-39-30-19 26-4-48z"/><path fill="#7a0014" d="M195 9L72 60l4 48 19-26z"/><path fill="#fff1f3" d="M195 9L8 46l64 14z"/></>}
    </svg>}
    {motion==='vortex'&&<div className="ted-singularity size-34 rounded-full sm:size-52"/>}
  </div>
}
export default function Journey(){
  const [intro,setIntro]=useState(true)
  const [screen,setScreen]=useState<Screen>('event')
  const [motion,setMotion]=useState<Motion|null>(null)
  const [arrive,setArrive]=useState(false)
  const [draft,setDraft]=useState<Draft>(empty)
  const view=useRef<HTMLDivElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const timers=useRef<number[]>([])
  useEffect(()=>()=>timers.current.forEach(clearTimeout),[])
  useEffect(()=>{
    if(!intro&&!motion){view.current?.querySelector<HTMLElement>('[data-screen-heading]')?.focus({preventScroll:true})}
  },[screen,intro,motion])
  function finish(){setIntro(false);window.scrollTo(0,0)}
  function go(next:Screen,kind:Motion='fade'){
    if(motion)return
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    setArrive(false);setMotion(reduced?'fade':kind)
    timers.current.push(window.setTimeout(()=>{
      setScreen(next);setArrive(true);window.scrollTo(0,0)
    },reduced?160:kind==='fade'?250:1130))
    timers.current.push(window.setTimeout(()=>setMotion(null),reduced?330:kind==='fade'?520:1760))
  }
  function pay(e:FormEvent<HTMLFormElement>){e.preventDefault();dialog.current?.showModal()}
  function complete(){dialog.current?.close();go('ticket','vortex')}
  const panelHeading='text-[clamp(2rem,5vw,3.25rem)] font-black leading-[.97] tracking-[-.06em]'
  return <div className="bg-[#0a0a0a] text-white">
    <div ref={view} inert={intro||!!motion} className={intro?'h-dvh overflow-hidden':undefined}>
      <div key={screen} className={motion?(arrive?'ted-arrive':motion==='fade'?'ted-fade-out':motion==='vortex'?'ted-collapse ted-spin-out':'ted-collapse'):undefined}>
        {screen==='event'?<Event register={()=>go('login','bird')} replay={()=>{window.scrollTo(0,0);setIntro(true)}}/>:
          <World screen={screen} back={()=>{setDraft(empty);go('event')}}>
            {screen==='login'&&<>
              <h1 className={panelHeading} tabIndex={-1} data-screen-heading>Sign in.</h1>
              <p className={`${muted} my-5`}>Take the next step toward TEDxSJEC. In this prototype, Google sign-in is simulated; no account is accessed.</p>
              <button className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 bg-white px-4 py-3 text-sm font-bold text-[#0a0a0a] hover:bg-[#f4e4e8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" onClick={()=>{setDraft({...empty,email:'avery@example.com'});go('form','plane')}}><span className="text-lg font-black" aria-hidden="true">G</span> Sign in with Google</button>
            </>}
            {screen==='form'&&<>
              <h1 className={panelHeading} tabIndex={-1} data-screen-heading>Register.</h1>
              <div className="my-3 flex flex-wrap items-center justify-between gap-x-3"><p className={muted}>Enter sample details to try the flow.</p><button type="button" className="min-h-11 cursor-pointer text-sm font-semibold text-[#ff9cab] underline underline-offset-4" onClick={()=>setDraft({name:'Avery Patel',email:'avery@example.com',phone:'+91 90000 00000',college:'St Joseph Engineering College',branch:'2nd year / Computer Science'})}>Use sample details</button></div>
              <form onSubmit={pay} className="grid grid-cols-1 gap-3 min-[440px]:grid-cols-2">
                {fields.map(([key,label,type,placeholder,auto])=><label key={key} className={`grid gap-1.5 text-sm font-semibold ${key==='name'?'min-[440px]:col-span-2':''}`}>{label}<input type={type} autoComplete={auto} required maxLength={120} pattern={key==='phone'?'\\+?[0-9][0-9 \\-]{6,24}':undefined} value={draft[key]} placeholder={placeholder} onChange={e=>setDraft({...draft,[key]:e.target.value})} className="min-h-11 w-full min-w-0 border border-white/30 bg-[#181316] px-3 text-sm text-white outline-none placeholder:text-[#c1b5b8] focus:border-[#ff6b7f] focus:ring-1 focus:ring-[#ff6b7f]"/></label>)}
                <button className={`${action} mt-2 min-[440px]:col-span-2`}>Pay and Register <span aria-hidden="true">↗</span></button>
              </form>
              <dialog ref={dialog} aria-labelledby="checkout-title" className="fixed inset-0 m-auto w-[min(100%-2.5rem,420px)] border border-[#ff6b7f]/50 bg-[#151013] p-6 text-white backdrop:bg-black/80">
                <p className={`${tag} mb-3`}>Razorpay / Demo checkout</p><h2 id="checkout-title" className="text-2xl font-black">Confirm demo payment</h2>
                <p className={`${muted} my-4`}>TEDxSJEC admission · ₹499 sample price. No payment details are requested and no money will be charged.</p>
                <div className="flex flex-wrap gap-3"><button className={secondary} onClick={()=>dialog.current?.close()}>Cancel</button><button className={action} onClick={complete}>Simulate payment</button></div>
              </dialog>
            </>}
            {screen==='ticket'&&<>
              <h1 className={panelHeading} tabIndex={-1} data-screen-heading>Thank you for registering!</h1>
              <p className={`${muted} mt-4`}>Your ticket number is</p><p className="my-2 font-mono text-xl font-bold tracking-widest text-[#ff9cab]">{ticket}</p>
              <Image src="/demo-ticket.svg" width={134} height={134} alt={`Demo QR code for ticket ${ticket}`} className="my-4 bg-white" unoptimized />
              <p className={muted}>In the live flow, your ticket would be emailed to {draft.email}. No email was sent in this prototype.</p>
              <button className={`${secondary} mt-5`} onClick={()=>{setDraft(empty);go('event')}}>Back to event ↗</button>
            </>}
          </World>}
      </div>
    </div>
    {intro&&<Intro finish={finish}/>}
    {motion&&<Fold motion={motion}/>}
  </div>
}
