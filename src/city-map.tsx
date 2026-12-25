import {ArrowRight, LockKeyhole, Star} from 'lucide-react'
import {copy, localLesson, type Language} from './i18n'
import {course, type LessonId} from './lessons'
import {prerequisite, unlocked, type Progress} from './progress'

const art = import.meta.env.BASE_URL + 'workshop/'
const cityTrail = 'M 84 430 C 120 350 180 250 250 250 S 370 430 450 430 S 570 250 650 250 S 790 430 870 430 S 1000 250 1080 250'
const walkingTrail = 'M 48 0 V 68 C 48 121 312 145 312 204 S 48 279 48 340 S 312 419 312 476 S 48 558 48 612 V 680'

function Trail({mobile = false}: {mobile?: boolean}) {
  const path = mobile ? walkingTrail : cityTrail
  return <svg className={`route-trail ${mobile ? 'route-trail-mobile' : 'route-trail-wide'}`}
    viewBox={mobile ? '0 0 360 680' : '0 0 1200 580'} preserveAspectRatio="none" aria-hidden="true">
    <path className="trail-edge" d={path}/>
    <path className="trail-lane" d={path}/>
    <path className="trail-stitches" d={path}/>
  </svg>
}

export function CityMap({language, progress, completedCount, next, open}: {
  language: Language
  progress: Progress
  completedCount: number
  next: LessonId | undefined
  open: (id: LessonId) => void
}) {
  const t = copy[language]
  const challenge = localLesson('profile', language)
  const challengeOpen = unlocked('profile', progress.completed)
  const challengeDone = progress.completed.includes('profile')

  return <section id="course-map" className="course-map" aria-labelledby="map-title">
    <div className="section-heading">
      <h2 id="map-title">{t.map}</h2>
      <div className="map-progress">
        <div className="progress-caption"><strong>{t.courseProgress}</strong><span>{completedCount} / {course.length}</span></div>
        <progress value={completedCount} max={course.length} aria-label={t.courseProgress}/>
      </div>
    </div>
    <div className="route-board">
      <img className="city-art" src={art + 'baku-city-map.webp'} width={1440} height={960} alt="" loading="lazy" decoding="async"/>
      <div className="city-route">
        <Trail/>
        <Trail mobile/>
        <ol className="route">
          {course.map(id => {
            const lesson = localLesson(id, language)
            const previous = prerequisite(id)
            const available = unlocked(id, progress.completed)
            const done = progress.completed.includes(id)
            const current = next === id
            return <li key={id} data-stop={id} className={current ? 'current' : done ? 'done' : available ? 'ready' : 'unavailable'}>
              <button type="button" className="lesson-card" aria-current={current ? 'step' : undefined} disabled={!available} onClick={() => open(id)}>
                <span className="lesson-token" aria-hidden="true">
                  <img src={art + `stop-${id}.svg`} width={160} height={160} alt="" loading="lazy" decoding="async"/>
                  {done && <span className="stop-star"><Star size={19} fill="currentColor"/></span>}
                </span>
                <span className="stop-panel">
                  <strong>{lesson.title}</strong>
                  <span className="status">
                    {done ? t.completed
                      : current ? <span className="stop-callout">{progress.resume === id || progress.steps[id] ? t.resumeStop : t.startStop}<ArrowRight size={16} aria-hidden="true"/></span>
                      : available ? t.ready
                      : previous && <><LockKeyhole size={14} aria-hidden="true"/><span>{t.lockedAfter(localLesson(previous, language).title)}</span></>}
                  </span>
                </span>
              </button>
            </li>
          })}
        </ol>
      </div>
    </div>
    <button type="button" className={`challenge ${challengeDone ? 'challenge-done' : challengeOpen ? 'challenge-ready' : 'challenge-locked'}`} disabled={!challengeOpen} onClick={() => open('profile')}>
      <img className="challenge-logo" src={art + 'stop-profile.svg'} width={52} height={52} alt="" aria-hidden="true"/>
      <span className="challenge-label"><strong>{challenge.title}</strong><small>{challenge.topic}</small></span>
      <span className="status">
        {challengeDone ? <><Star size={15} fill="currentColor" aria-hidden="true"/>{t.completed}</>
          : challengeOpen ? <>{t.ready}<ArrowRight size={16} aria-hidden="true"/></>
          : <><LockKeyhole size={14} aria-hidden="true"/><span>{t.lockedAfter(localLesson('dictionaries', language).title)}</span></>}
      </span>
    </button>
  </section>
}
