import {useId, type ReactNode} from 'react'

type Mood = 'neutral' | 'thinking' | 'happy'

function RobotDrawing({mood}: {mood: Mood}) {
  const material = useId()
  return <g stroke="var(--drawing-ink)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <defs><linearGradient id={material} x1="0" y1="0" x2="0.85" y2="1">
      <stop stopColor="#a3efda"/><stop offset=".57" stopColor="#65d4ba"/><stop offset="1" stopColor="#399c8c"/>
    </linearGradient></defs>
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
    <path d="M27 35c9-10 54-10 65 0 6 6 8 36 1 43-10 9-55 10-66 0-8-7-7-36 0-43Z" fill={`url(#${material})`}/>
    <rect x="31" y="38" width="59" height="37" rx="10" fill="#16352f"/>
    <g fill="none" stroke="#a6f6d9" strokeWidth="2.8">
      {mood === 'happy' ? <path d="M40 50q4-7 8 0m23 0q4-7 8 0"/> : mood === 'thinking' ? <path d="m40 50 8-2m23 0h7"/> : <><path d="M42 47v4m36-5v6"/></>}
      {mood === 'happy' ? <path d="M53 60q6 10 14 0"/> : mood === 'thinking' ? <path d="M55 62h9"/> : <path d="M56 60q0-5 4-5t4 5q0 4-4 4t-4-4Z"/>}
    </g>
    <path d="m80 29 6 2" stroke="#fff7d7" strokeWidth="2"/>
  </g>
}

export function Workshop() {
  return <div className="toy-scene">
    <img className="workshop-art" src={import.meta.env.BASE_URL + 'workshop/toy-workshop.webp'}
      width={1100} height={726} alt="Zey on a toy workbench with blocks, a desk lamp and a tiny screen that says Hi!" fetchPriority="high"/>
  </div>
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
