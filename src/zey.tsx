import {useEffect, useRef, useState, type ReactNode} from 'react'

type Mood = 'neutral' | 'thinking' | 'happy'
type StationKind = 'workshop' | 'school' | 'library' | 'press'

const art = import.meta.env.BASE_URL + 'workshop/'

export function Workshop({alt}: {alt: string}) {
  const [greeted, setGreeted] = useState(false)
  const greeting = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(greeting.current), [])

  return <div className="toy-scene">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={art + 'taghiyev-standing.webp'}/>
      <img className="workshop-art"
        src={art + (greeted ? 'taghiyev-idle.webp' : 'taghiyev-greeting.webp')}
        width={320} height={460} alt={alt} fetchPriority="high" onLoad={() => {
          if (!greeted && greeting.current === undefined) {
            greeting.current = window.setTimeout(() => setGreeted(true), 1400)
          }
        }}/>
    </picture>
  </div>
}

function ZeyPortrait({mood}: {mood: Mood}) {
  const still = art + `taghiyev-${mood}.webp`
  return <picture key={mood} className={`zey-portrait zey-${mood}`}>
    <source media="(prefers-reduced-motion: reduce)" srcSet={still}/>
    <img src={art + `taghiyev-${mood}-motion.webp`} width={192} height={192} alt=""/>
  </picture>
}

export function Station({kind}: {kind: StationKind}) {
  return <svg viewBox="0 0 80 72" className="station-art" aria-hidden="true" fill="none" stroke="#554139" strokeWidth="1.6" strokeLinejoin="round">
    <path d="m8 51 32-16 32 16v7L40 71 8 58Z" fill="#a6764c"/><path d="m8 51 32-16 32 16-32 14Z" fill="#e9cc9c"/>
    <path d="m17 31 23 10 23-10v20L40 61 17 51Z" fill="#dcad78"/>
    <path d="M40 41 63 31v20L40 61Z" fill="#b58157"/>
    <path d="m15 30 25-15 25 15-25 13Z" fill={kind === 'workshop' ? '#408f83' : kind === 'press' ? '#8c758c' : '#ba794f'}/>
    <path d="m46 58 1-12q4-10 10-5v12Z" fill="#594439"/>
    {kind === 'workshop' && <><path d="m19 38 17 7v11l-17-7Z" fill="#fff0c2"/><path d="m17 35 23 10-4 6-22-10Z" fill="#75c7b3"/><path d="m50 21 5-3v8l-5 3Z" fill="#e3aa6a"/></>}
    {kind === 'school' && <><path d="m15 30 25-15 25 15-25 6Z" fill="#f1ce8b"/><path d="m21 40 5 2v9l-5-2zm9 4 5 2v9l-5-2z" fill="#fff0c2"/><path d="M41 18V7l12 4-12 4" fill="#70c4b0"/></>}
    {kind === 'library' && <><path d="m19 42 17 7v6l-17-7Z" fill="#ffedbf"/><path d="m25 24 10-4 6 3 6-3 9 4v8l-9-2-6 4-7-4-9 2Z" fill="#f9edc9"/><path d="M41 23v11" stroke="#b49067"/></>}
    {kind === 'press' && <><path d="m20 38 16 7v7l-16-7Z" fill="#ffedc8"/><path d="m26 25 15-6 15 6-15 6Z" fill="#75616c"/><path d="M31 24V13l10-4 11 4v11l-11 5Z" fill="#f8e9bd"/><path d="m32 14 9 4 10-4m-10 4v11" stroke="#b49067"/></>}
  </svg>
}

export function Zey({mood = 'neutral', children}: {mood?: Mood; children: ReactNode}) {
  return <div className="zey">
    <ZeyPortrait mood={mood}/>
    <div className="zey-line"><strong>Zey</strong><div>{children}</div></div>
  </div>
}
