import type { ReactNode } from 'react'

export function Zey({mood = 'neutral', children}: {mood?: 'neutral' | 'thinking' | 'happy'; children: ReactNode}) {
  return <div className="zey">
    <div className={`zey-robot zey-${mood}`} aria-hidden="true">
      <div className="zey-antenna"/>
      <div className="zey-head"><div className="zey-screen"><i/><i/><span>&gt;_</span></div></div>
      <div className="zey-base"/>
    </div>
    <div className="zey-line"><strong>Zey</strong><div>{children}</div></div>
  </div>
}
