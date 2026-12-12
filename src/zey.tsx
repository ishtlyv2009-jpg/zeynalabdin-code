import type {ReactNode} from 'react'
import type {Copy} from './i18n'

type Mood = 'neutral' | 'thinking' | 'happy'
const art = import.meta.env.BASE_URL + 'workshop/'

export function Workshop({alt, dark}: {alt: string; dark: boolean}) {
  return <div className="toy-scene">
    <img className="workshop-art" src={art + (dark ? 'zey-workshop-night.webp' : 'zey-workshop-day.webp')}
      width={1440} height={960} alt={alt} fetchPriority="high"/>
  </div>
}

export function Zey({t, mood = 'neutral', children}: {t: Copy; mood?: Mood; children: ReactNode}) {
  return <div className="zey">
    <img className={`zey-portrait zey-${mood}`} src={art + 'zey-snow-leopard-portrait.webp'}
      width={192} height={192} alt={t.portrait}/>
    <div className="zey-line"><strong>Zey</strong><div>{children}</div></div>
  </div>
}
