import type { ReactNode } from 'react'

type Mood = 'neutral' | 'thinking' | 'happy'

export function ZeyRobot({mood = 'neutral'}: {mood?: Mood}) {
  return <div className={`zey-robot zey-${mood}`} aria-hidden="true">
    <div className="zey-antenna"/>
    <div className="zey-head"><div className="zey-screen"><i/><i/><span>&gt;_</span></div></div>
    <div className="zey-base"/>
  </div>
}

export function Zey({mood, children}: {mood?: Mood; children: ReactNode}) {
  return <div className="zey">
    <ZeyRobot mood={mood}/>
    <div className="zey-line"><strong>Zey</strong><div>{children}</div></div>
  </div>
}
