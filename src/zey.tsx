import {useId, type ReactNode} from 'react'

type Mood = 'neutral' | 'thinking' | 'happy'
type StationKind = 'workshop' | 'school' | 'library' | 'press'

export function Workshop({alt}: {alt: string}) {
  return <div className="toy-scene">
    <img className="workshop-art" src={import.meta.env.BASE_URL + 'workshop/baku-workshop.webp'}
      width={1120} height={747} alt={alt} fetchPriority="high"/>
  </div>
}

function ZeyPortrait({mood}: {mood: Mood}) {
  const id = useId()
  return <svg className={`zey-robot zey-${mood}`} viewBox="0 0 120 125" aria-hidden="true">
    <defs>
      <linearGradient id={id + 'cap'} x2=".8" y2="1"><stop stopColor="#625954"/><stop offset="1" stopColor="#282322"/></linearGradient>
      <linearGradient id={id + 'face'} x2=".8" y2="1"><stop stopColor="#ffdfae"/><stop offset="1" stopColor="#d89564"/></linearGradient>
      <linearGradient id={id + 'coat'} x2=".8" y2="1"><stop stopColor="#77706b"/><stop offset="1" stopColor="#332d2e"/></linearGradient>
    </defs>
    <ellipse cx="61" cy="116" rx="43" ry="6" fill="#362619" opacity=".22"/>
    <g stroke="#342822" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M22 112c2-19 15-28 39-28s35 9 38 28c-21 8-55 8-77 0Z" fill={`url(#${id}coat)`}/>
      <path d="m43 89 18 20 17-19-18 7Z" fill="#f6e3ba"/>
      <path d="m45 91-7 11 13 3m25-14 8 11-13 3" fill="none" stroke="#99847c"/>
      <path d="M27 57c-12-4-14 14 1 15m65-15c12-4 14 14-1 15" fill="#e8ad7e"/>
      <path d="M27 44q32-19 66 0v23c0 21-12 32-33 32S27 87 27 67Z" fill={`url(#${id}face)`}/>
      <path d="M27 68c6 9 14 10 21 7 5-3 9-3 12 0 4-3 8-3 13 0 7 3 15 1 20-7-2 22-13 33-33 34-20-1-31-12-33-34Z" fill={`url(#${id}cap)`}/>
      <path d="M25 45c-3-26 8-37 34-38 28-1 40 12 36 37-17-6-51-6-70 1Z" fill={`url(#${id}cap)`}/>
      <path d="M34 29q8-14 29-13m11 2 6 3M29 37q33-9 60-1" stroke="#877970" fill="none" opacity=".6"/>
      <g fill="none" strokeLinecap="round">
        <path strokeWidth="3.5" d={mood === 'thinking' ? 'M36 58q7-7 15-3m17 3q8-1 15 3' : 'M36 57q7-5 15-2m17 0q8-3 15 2'}/>
        {mood === 'happy' ? <path d="M40 65q4-6 8 0m24 0q4-6 8 0"/> :
          <path strokeWidth="4" d={mood === 'thinking' ? 'M46 63v2m31-2v2' : 'M44 62v4m32-4v4'}/>}
        <path d="M56 70q4 3 8 0" stroke="#b77656"/>
        <path d="M46 81q9-1 14-5 5 4 14 5" stroke="#211a18" strokeWidth="3"/>
        <path d={mood === 'happy' ? 'M53 85q7 10 14 0Z' : mood === 'thinking' ? 'M58 87q4-2 8-2' : 'M56 85q5 4 10-1'} stroke="#ffd29e" fill={mood === 'happy' ? '#ffd29e' : 'none'}/>
      </g>
      <circle cx="62" cy="112" r="2" fill="#edba62" stroke="none"/>
    </g>
  </svg>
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
