import {createRoot} from 'react-dom/client'
import {useState,useEffect} from 'react'
import {BrowserRouter,Routes,Route,NavLink,Link,useLocation} from 'react-router-dom'
import {Menu as Burger,X,MessageCircle} from 'lucide-react'
import * as P from './pages'
import {Logo} from './ui'
import {contact} from './data'
import './index.css'
const pages=[['/','Home',P.Home],['/about','About',P.About],['/menu','Menu',P.Menu],['/reservations','Reservations',P.Reservations],['/private-dining','Private Dining',P.Private],['/gallery','Gallery',P.Gallery],['/contact','Contact',P.Contact]]
function App(){const[open,set]=useState(false),{pathname}=useLocation()
useEffect(()=>{set(false);scrollTo(0,0);const t=pages.find(p=>p[0]===pathname)?.[1]||'Page not found';document.title=`${t} | SENSO`},[pathname])
const links=pages.map(([to,l])=><NavLink key={to} to={to} end onClick={()=>set(false)} className={({isActive})=>`hover:text-gold ${isActive?'text-gold':'text-ivory'}`}>{l}</NavLink>)
return<><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-ink/90"><div className="wrap flex h-20 items-center justify-between"><Link to="/" aria-label="SENSO home"><Logo/></Link><nav className="hidden gap-6 text-sm lg:flex">{links}</nav><button className="text-ivory lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Burger/>}</button></div>{open&&<nav className="flex flex-col gap-4 bg-ink px-6 pb-6 lg:hidden">{links}</nav>}</header>
<main id="main"><Routes>{pages.map(([to,,C])=><Route key={to} path={to} element={<C/>}/>)}<Route path="*" element={<P.NotFound/>}/></Routes></main>
<footer className="wrap py-16 text-sm"><Logo className="text-ivory"/><p className="my-4 font-serif text-xl">An Italian Experience Worth Remembering.</p><nav className="flex flex-wrap gap-4">{links}</nav><p className="mt-6">SENSO is a fictional restaurant, created as a BUILDSHIFT demonstration project.</p></footer>
<a href={`https://wa.me/${contact.whatsapp}`} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-10 rounded-full bg-gold p-3 text-ink"><MessageCircle/></a></>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
