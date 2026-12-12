import {useState} from 'react'
import {type Exercise, optionLabels} from './lessons'
import {Zey} from './zey'
import {Example} from './example'
import {type Copy} from './i18n'
import {type Draft} from './progress'

type Props = {t: Copy; exercise: Exercise; draft: Draft; save: (draft: Draft, wrong?: boolean) => void; advance: () => void; nextLabel: string}

export function Exercises({t, exercise, draft, save, advance, nextLabel}: Props) {
  const [wrong, setWrong] = useState(false)
  const passed = !!draft.passed

  function check() {
    if (draft.choice === undefined || passed) return
    const correct = draft.choice === exercise.answer
    setWrong(!correct)
    save({...draft, passed: correct}, !correct)
  }

  return <section className="exercise exercise-work kids-exercise">
    <div className="exercise-brief"><Zey t={t}><p>{exercise.explanation}</p></Zey></div>
    <Example t={t} code={exercise.example}/>
    <div className="question-prompt"><Zey t={t}><h2 id="question-prompt">{exercise.prompt}</h2></Zey></div>
    {exercise.code && <pre className="snippet">{exercise.code}</pre>}
    <fieldset className="choices" aria-labelledby="question-prompt">{exercise.options.map((option, index) =>
      <label key={option}>
        <input type="radio" name="answer" checked={draft.choice === index} disabled={passed} onChange={() => {
          setWrong(false)
          save({choice: index})
        }}/>
        <span className="choice-letter">{optionLabels[index]}</span>
        <code>{option}</code>
      </label>
    )}</fieldset>
    {(passed || wrong) && <div role="status" className="zey-feedback">
      <Zey t={t} mood={passed ? 'happy' : 'thinking'}><p>{passed ? exercise.correct : `${exercise.hint} ${t.tryAgain}`}</p></Zey>
    </div>}
    <div className="actions answer-actions">
      {passed ? <button className="primary" onClick={advance}>{nextLabel}</button>
        : <button className="primary" disabled={draft.choice === undefined} onClick={check}>{t.check}</button>}
    </div>
  </section>
}
