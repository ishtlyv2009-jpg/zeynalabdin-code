import type { ReactNode } from 'react'

type Mood = 'neutral' | 'thinking' | 'happy'

function RobotDrawing({mood, greeting = false}: {mood: Mood; greeting?: boolean}) {
  return <g stroke="var(--drawing-ink)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M45 101v13m31-13v13" fill="none"/>
    <path d="M43 112h-5c-6 0-8 4-8 8h21v-8zm33 0h6c6 0 8 4 8 8H69v-8z" fill="#f7ca57"/>
    <path d="M39 85c-9 1-15 7-16 16m58-16c8 1 14 7 16 14" fill="none"/>
    <circle cx="22" cy="104" r="5" fill="#f7ca57"/><circle cx="98" cy="102" r="5" fill="#f7ca57"/>
    <rect x="38" y="76" width="45" height="31" rx="10" fill="#5fc7ad"/>
    <path d="m49 94 4 4 7-8" stroke="#19483e" strokeWidth="2.5" fill="none"/>
    <circle cx="71" cy="94" r="3" fill="#f7ca57" strokeWidth="1.5"/>
    <path d="m39 27-5-13" fill="none"/><circle cx="33" cy="11" r="5" fill="#f7ca57"/>
    <rect x="15" y="46" width="13" height="23" rx="6" fill="#f7ca57"/>
    <rect x="93" y="46" width="13" height="23" rx="6" fill="#f7ca57"/>
    <path d="M27 35c9-10 54-10 65 0 6 6 8 36 1 43-10 9-55 10-66 0-8-7-7-36 0-43Z" fill="#65d4ba"/>
    <rect x="31" y="38" width="59" height="37" rx="10" fill="#16352f"/>
    <g fill="none" stroke="#a6f6d9" strokeWidth="2.8">
      {mood === 'happy' ? <path d="M40 50q4-7 8 0m23 0q4-7 8 0"/> : mood === 'thinking' ? <path d="m40 50 8-2m23 0h7"/> : <><path d="M42 47v4m36-5v6"/></>}
      {!greeting && (mood === 'happy' ? <path d="M53 60q6 10 14 0"/> : mood === 'thinking' ? <path d="M55 62h9"/> : <path d="M56 60q0-5 4-5t4 5q0 4-4 4t-4-4Z"/>)}
    </g>
    {greeting && <text x="60" y="69" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="16" fill="#a6f6d9" stroke="none">Hi!</text>}
    <path d="m80 29 6 2" stroke="#fff7d7" strokeWidth="2"/>
  </g>
}

export function Workshop() {
  return <svg className="workshop-art" viewBox="0 0 480 304" fill="none" aria-hidden="true">
    <g stroke="var(--drawing-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 263c93 1 263 1 443-1" stroke="var(--art-floor)"/>
      <rect x="284" y="37" width="145" height="108" rx="10" fill="var(--art-board)"/>
      <path d="M301 52h111m-111 76h111" stroke="var(--art-floor)" strokeDasharray="1 12" strokeWidth="4"/>
      <path d="M313 80a12 12 0 0 1 6-19v11l8 4 7-6-2-10a13 13 0 0 1-3 23l-4 29-10-1 3-30z" fill="#a9d4d1"/>
      <path d="m357 65 11 3-3 20-12-2zm-3 21 10 2-5 27-10-2z" fill="#f3b18f"/>
      <path d="M396 70l11 4-4 28-13-1z" fill="#f7ca57"/>
      <path d="m395 80 5 5-7 5" strokeWidth="2"/>
      <path d="M183 200v61m236-61v61" strokeWidth="11"/>
      <path d="M174 198h255v16H174z" fill="var(--art-wood)"/>
      <path d="M179 220h245" stroke="var(--art-floor)"/>
      <rect x="357" y="158" width="59" height="40" rx="4" fill="#dabbf0"/>
      <path d="M357 168h59m-29-10v13"/>
      <path d="m390 177 15 1 3 11-17 2z" fill="#fff4cc" strokeWidth="2"/>
      <path d="m396 184 5 1" strokeWidth="1.5"/>
      <path d="M291 193h49l-8-16h-33z" fill="#f7ca57"/>
      <path d="m303 183 6 5m7-7 4 5m6-5 5 5" strokeWidth="1.5"/>
      <path d="m101 89 3-12 5 12 12 4-12 5-4 12-4-12-12-4z" fill="#f7ca57" strokeWidth="2"/>
      <path d="M46 185q-13-7-21-1m32-17q-8-12-15-12" stroke="var(--art-floor)"/>
    </g>
    <g transform="translate(59 88) scale(1.43)"><RobotDrawing mood="happy" greeting/></g>
  </svg>
}

export function ZeyRobot({mood = 'neutral'}: {mood?: Mood}) {
  return <svg className={`zey-robot zey-${mood}`} viewBox="10 4 102 121" aria-hidden="true"><RobotDrawing mood={mood}/></svg>
}

export function Zey({mood, children}: {mood?: Mood; children: ReactNode}) {
  return <div className="zey">
    <ZeyRobot mood={mood}/>
    <div className="zey-line"><strong>Zey</strong><div>{children}</div></div>
  </div>
}
