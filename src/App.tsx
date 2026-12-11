import { useEffect, useMemo, useState } from 'react'
import {
  CLASSES,
  DATA_AS_OF,
  DATA_NOTES,
  ENTRIES,
  GLOSSARY,
  NEXT_EVENT_DATES,
  LESSONS,
  QUIZ,
  ROUNDS,
  STORYLINES,
  classById,
  type ClassId,
  type Entry,
  type Round,
} from './data'

type Tab = 'home' | 'learn' | 'classes' | 'grid' | 'season' | 'glossary'

const TABS: { id: Tab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'Learn' },
  { id: 'classes', label: 'Classes' },
  { id: 'grid', label: 'Grid' },
  { id: 'season', label: 'Season' },
  { id: 'glossary', label: 'Glossary' },
]

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage unavailable: keep state in memory */
    }
  }, [key, value])
  return [value, setValue] as const
}

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(t)
  }, [intervalMs])
  return now
}

// Day precision is enough for "past" styling; the countdown uses a live clock.
const today = new Date().toISOString().slice(0, 10)

const entryKey = (e: Entry) => `${e.cls}-${e.num}-${e.team}`

function ClassChip({ id }: { id: ClassId }) {
  const c = classById(id)
  return (
    <span className="chip" style={{ '--c': c.color } as React.CSSProperties}>
      {c.short}
    </span>
  )
}

function NumberPanel({ entry }: { entry: Entry }) {
  const c = classById(entry.cls)
  return (
    <span className={`num num-${entry.cls}`} style={{ '--c': c.color } as React.CSSProperties}>
      {entry.num}
    </span>
  )
}

/* ---------- Home ---------- */

const DAY = 86400000

function roundTimes(r: Round) {
  // Without a published green-flag time, count down to local midnight of race day.
  const start = r.start ? new Date(r.start).getTime() : new Date(`${r.date}T00:00:00`).getTime()
  const end = r.end ? new Date(r.end).getTime() : start + DAY
  return { start, end, exact: Boolean(r.start) }
}

function Countdown({ round }: { round: Round }) {
  const now = useNow()
  const { start, end, exact } = roundTimes(round)
  const racing = exact && now >= start && now < end

  if (!exact) {
    const days = Math.max(0, Math.ceil((start - now) / DAY))
    return (
      <div>
        <div className="eyebrow">Race day in</div>
        <div className="countdown">
          <div className="cd-cell">
            <span className="cd-num">{days}</span>
            <span className="cd-label">{days === 1 ? 'day' : 'days'}</span>
          </div>
        </div>
      </div>
    )
  }

  const diff = Math.max(0, (racing ? end : start) - now)
  const d = Math.floor(diff / DAY)
  const h = Math.floor((diff % DAY) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const sec = Math.floor((diff % 60000) / 1000)
  const cells: [number, string][] = racing
    ? [
        [h + d * 24, 'hours'],
        [m, 'min'],
        [sec, 'sec'],
      ]
    : [
        [d, 'days'],
        [h, 'hours'],
        [m, 'min'],
        [sec, 'sec'],
      ]
  return (
    <div>
      <div className="eyebrow">{racing ? 'Race in progress · time remaining' : 'Green flag in'}</div>
      <div className="countdown" role="timer">
        {cells.map(([v, l]) => (
          <div className="cd-cell" key={l}>
            <span className="cd-num">{String(v).padStart(2, '0')}</span>
            <span className="cd-label">{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Home({
  done,
  quizBest,
  favs,
  go,
  openLesson,
}: {
  done: string[]
  quizBest: number
  favs: string[]
  go: (t: Tab) => void
  openLesson: (id: string) => void
}) {
  const now = useNow(60000)
  const nextRound = ROUNDS.find((r) => roundTimes(r).end > now)
  const upcoming = nextRound ? ROUNDS.filter((r) => r.n > nextRound.n).slice(0, 3) : []
  const nextLesson = LESSONS.find((l) => !done.includes(l.id))
  const lessonPct = done.length / LESSONS.length
  const quizPct = quizBest / QUIZ.length
  const fluency = Math.round((lessonPct * 0.7 + quizPct * 0.3) * 100)
  const followed = ENTRIES.filter((e) => favs.includes(entryKey(e)))
  const showDates = nextRound?.n === 1

  return (
    <div className="stack">
      {nextRound ? (
        <section className="hero">
          <div className="hero-title">
            <div className="eyebrow">
              Next race · Round {nextRound.n} of {ROUNDS.length}
            </div>
            <h1>{nextRound.name}</h1>
            <p>
              {nextRound.dates}, 2027 · {nextRound.track} · {nextRound.length}
            </p>
            <div className="round-classes hero-classes">
              {nextRound.classes.map((c) => (
                <ClassChip key={c} id={c} />
              ))}
            </div>
          </div>
          <Countdown round={nextRound} />
        </section>
      ) : (
        <section className="hero">
          <div className="hero-title">
            <h1>The 2027 season is complete</h1>
            <p>Update src/data.ts with the next season's schedule.</p>
          </div>
        </section>
      )}

      <section className="card">
        <div className="row-between">
          <h2>Your IMSA fluency</h2>
          <span className="big-pct">{fluency}%</span>
        </div>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${fluency}%` }} />
        </div>
        <p className="muted">
          {done.length} of {LESSONS.length} lessons read · best quiz score {quizBest}/{QUIZ.length}
        </p>
        {nextLesson ? (
          <button className="btn primary" onClick={() => openLesson(nextLesson.id)}>
            Next: {nextLesson.title} <span className="btn-meta">{nextLesson.mins} min</span>
          </button>
        ) : (
          <button className="btn primary" onClick={() => go('glossary')}>
            All lessons read — take the quiz
          </button>
        )}
      </section>

      <section className="card">
        <h2>The four classes</h2>
        <p className="muted">Each class is its own race within the race. Tap for the full guide.</p>
        <div className="class-strip">
          {CLASSES.map((c) => (
            <button
              key={c.id}
              className="class-tile"
              style={{ '--c': c.color } as React.CSSProperties}
              onClick={() => go('classes')}
            >
              <span className="ct-name">{c.short}</span>
              <span className="ct-kind">{c.kind}</span>
              <span className="ct-kind">{c.id === 'GTD' || c.id === 'LMP2' ? 'Pro-Am' : 'All-pro'}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="row-between">
          <h2>Cars you follow</h2>
          <button className="link" onClick={() => go('grid')}>
            {followed.length ? 'Edit' : 'Browse the grid'}
          </button>
        </div>
        {followed.length === 0 ? (
          <p className="muted">
            Star a few cars on the Grid tab and they will show up here. Following two or three cars in one
            class is the easiest way into a race.
          </p>
        ) : (
          <ul className="followed">
            {followed.map((e) => (
              <li key={entryKey(e)}>
                <NumberPanel entry={e} />
                <div>
                  <div className="entry-team">{e.team}</div>
                  <div className="entry-car">
                    {e.car} · {e.drivers.filter((d) => d !== 'TBA').join(', ') || 'Drivers TBA'}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <h2>2027 storylines</h2>
        <ul className="stories">
          {STORYLINES.map((st) => (
            <li key={st.title}>
              <div className="story-head">
                <span className="story-title">{st.title}</span>
                {st.cls && <ClassChip id={st.cls} />}
              </div>
              <p className="muted">{st.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {showDates && (
        <section className="card">
          <h2>Rolex 24 key dates</h2>
          <ol className="timeline">
            {NEXT_EVENT_DATES.map((k) => (
              <li key={k.when + k.what} className={k.date < today ? 'past' : ''}>
                <span className="tl-when">{k.when}</span>
                <span className="tl-what">{k.what}</span>
                {k.detail && <span className="tl-detail">{k.detail}</span>}
              </li>
            ))}
          </ol>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="card">
          <div className="row-between">
            <h2>Coming up</h2>
            <button className="link" onClick={() => go('season')}>
              Full calendar
            </button>
          </div>
          <ul className="upcoming">
            {upcoming.map((r) => (
              <li key={r.n}>
                <span className="tl-when">{r.dates}</span>
                <span className="tl-what">{r.name}</span>
                <span className="tl-detail">
                  {r.track} · {r.length}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card subtle">
        <h3>About this data</h3>
        <p className="muted">Compiled {DATA_AS_OF}. Things to know:</p>
        <ul className="notes">
          {DATA_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/* ---------- Learn ---------- */

function Learn({
  done,
  setDone,
  open,
  setOpen,
}: {
  done: string[]
  setDone: (v: string[]) => void
  open: string | null
  setOpen: (id: string | null) => void
}) {
  const lesson = LESSONS.find((l) => l.id === open)

  if (lesson) {
    const idx = LESSONS.indexOf(lesson)
    const nextLesson = LESSONS[idx + 1]
    const isDone = done.includes(lesson.id)
    const finish = () => {
      if (!isDone) setDone([...done, lesson.id])
      setOpen(nextLesson ? nextLesson.id : null)
      window.scrollTo(0, 0)
    }
    return (
      <article className="lesson">
        <button className="link" onClick={() => setOpen(null)}>
          ← All lessons
        </button>
        <div className="eyebrow">
          Lesson {idx + 1} of {LESSONS.length} · {lesson.mins} min
        </div>
        <h1>{lesson.title}</h1>
        {lesson.body.map((b, i) => (
          <div key={i}>
            {b.h && <h3>{b.h}</h3>}
            {b.p && <p>{b.p}</p>}
            {b.list && (
              <ul>
                {b.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <div className="takeaway">
          <span className="eyebrow">If you remember one thing</span>
          <p>{lesson.takeaway}</p>
        </div>
        <button className="btn primary" onClick={finish}>
          {isDone ? 'Continue' : 'Got it'}
          {nextLesson && <span className="btn-meta">Next: {nextLesson.title}</span>}
        </button>
      </article>
    )
  }

  return (
    <div className="stack">
      <header className="page-head">
        <h1>Learn</h1>
        <p className="muted">
          Ten short lessons, about 25 minutes in total. Read them in order and IMSA will make sense.
        </p>
      </header>
      <ol className="lesson-list">
        {LESSONS.map((l, i) => {
          const isDone = done.includes(l.id)
          return (
            <li key={l.id}>
              <button className={`lesson-row ${isDone ? 'done' : ''}`} onClick={() => setOpen(l.id)}>
                <span className="lesson-idx">{isDone ? '✓' : i + 1}</span>
                <span className="lesson-text">
                  <span className="lesson-title">{l.title}</span>
                  <span className="muted">{l.summary}</span>
                </span>
                <span className="lesson-mins">{l.mins} min</span>
              </button>
            </li>
          )
        })}
      </ol>
      {done.length > 0 && (
        <button className="link" onClick={() => setDone([])}>
          Reset progress
        </button>
      )}
    </div>
  )
}

/* ---------- Classes ---------- */

function Classes({ go }: { go: (t: Tab) => void }) {
  return (
    <div className="stack">
      <header className="page-head">
        <h1>Classes</h1>
        <p className="muted">Four categories of car share the track. Each only races its own kind.</p>
      </header>

      <section className="card">
        <h3>Relative speed</h3>
        <div className="pace">
          {CLASSES.map((c) => (
            <div className="pace-row" key={c.id}>
              <span className="pace-label">{c.short}</span>
              <div className="pace-track">
                <div
                  className="pace-fill"
                  style={{ width: `${(c.pace - 70) * (100 / 30)}%`, background: c.color }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="muted small">
          Illustrative, not to scale. At Daytona a GTP lap is roughly 10 seconds quicker than a GT3 lap, so
          prototypes lap GT cars every 10–12 laps.
        </p>
      </section>

      {CLASSES.map((c) => (
        <section className="card class-card" key={c.id} style={{ '--c': c.color } as React.CSSProperties}>
          <div className="row-between">
            <div>
              <div className="eyebrow">{c.kind}</div>
              <h2>
                {c.short} <span className="class-full">{c.name}</span>
              </h2>
            </div>
            <span className={`num num-${c.id}`}>{c.id === 'GTDPRO' ? '3' : c.id === 'GTP' ? '7' : c.id === 'LMP2' ? '99' : '57'}</span>
          </div>
          <p className="lead">{c.tagline}</p>
          <p>{c.what}</p>
          <dl>
            <dt>Cars</dt>
            <dd>{c.cars}</dd>
            <dt>Drivers</dt>
            <dd>{c.drivers}</dd>
            <dt>How to spot one</dt>
            <dd>
              <ul>
                {c.spot.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </dl>
          <p className="muted small">{c.rolexCount} cars entered for the season-opening Rolex 24.</p>
        </section>
      ))}
      <button className="btn" onClick={() => go('grid')}>
        See who is in each class
      </button>
    </div>
  )
}

/* ---------- Grid ---------- */

function Grid({ favs, setFavs }: { favs: string[]; setFavs: (v: string[]) => void }) {
  const [cls, setCls] = useState<ClassId | 'ALL' | 'FAV'>('ALL')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return ENTRIES.filter((e) => {
      if (cls === 'FAV' && !favs.includes(entryKey(e))) return false
      if (cls !== 'ALL' && cls !== 'FAV' && e.cls !== cls) return false
      if (!needle) return true
      return [e.num, e.team, e.car, ...e.drivers].join(' ').toLowerCase().includes(needle)
    })
  }, [cls, q, favs])

  const toggle = (e: Entry) => {
    const k = entryKey(e)
    setFavs(favs.includes(k) ? favs.filter((f) => f !== k) : [...favs, k])
  }

  const filters: { id: ClassId | 'ALL' | 'FAV'; label: string; color?: string }[] = [
    { id: 'ALL', label: 'All' },
    ...CLASSES.map((c) => ({ id: c.id, label: c.short, color: c.color })),
    { id: 'FAV', label: `★ ${favs.length}` },
  ]
  const active = cls !== 'ALL' && cls !== 'FAV' ? classById(cls) : null
  const listedInClass = active ? ENTRIES.filter((e) => e.cls === active.id).length : 0

  return (
    <div className="stack">
      <header className="page-head">
        <h1>Grid</h1>
        <p className="muted">
          Who is racing in 2027. This is the preliminary entry list for round 1, the Rolex 24, which
          includes one-off entries alongside the full-season cars. Star the cars you want to follow.
        </p>
      </header>

      <div className="filters" role="tablist" aria-label="Filter by class">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={cls === f.id}
            className={`filter ${cls === f.id ? 'on' : ''}`}
            style={f.color ? ({ '--c': f.color } as React.CSSProperties) : undefined}
            onClick={() => setCls(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <input
        className="search"
        type="search"
        placeholder="Search driver, team, car or number"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search entries"
      />

      {active && listedInClass < active.rolexCount && (
        <p className="muted small">
          Showing {listedInClass} of {active.rolexCount} {active.short} entries — the rest were not confirmed
          in coverage when this was compiled ({DATA_AS_OF}).
        </p>
      )}

      {list.length === 0 && (
        <p className="empty">
          {cls === 'FAV' && favs.length === 0
            ? 'No starred cars yet. Tap the star on any car to follow it.'
            : 'No entries match.'}
        </p>
      )}

      <ul className="entries">
        {list.map((e) => {
          const k = entryKey(e)
          const fav = favs.includes(k)
          return (
            <li key={k} className="entry">
              <NumberPanel entry={e} />
              <div className="entry-body">
                <div className="entry-team">{e.team}</div>
                <div className="entry-car">
                  {e.car} · <ClassChip id={e.cls} />
                </div>
                <div className="entry-drivers">
                  {e.drivers.map((d) => (
                    <span key={d} className={d === 'TBA' ? 'tba' : ''}>
                      {d}
                    </span>
                  ))}
                </div>
                {e.note && <div className="entry-note">{e.note}</div>}
              </div>
              <button
                className={`star ${fav ? 'on' : ''}`}
                aria-pressed={fav}
                aria-label={`${fav ? 'Unstar' : 'Star'} car ${e.num} ${e.team}`}
                onClick={() => toggle(e)}
              >
                {fav ? '★' : '☆'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------- Season ---------- */

function Season() {
  const nextRound = ROUNDS.find((r) => r.date >= today)
  return (
    <div className="stack">
      <header className="page-head">
        <h1>2027 season</h1>
        <p className="muted">
          Eleven rounds. Not every class races everywhere, and five long races form the Michelin Endurance
          Cup.
        </p>
      </header>
      <ol className="rounds">
        {ROUNDS.map((r) => {
          const past = r.date < today
          const isNext = r === nextRound
          return (
            <li key={r.n} className={`round ${past ? 'past' : ''} ${isNext ? 'next' : ''}`}>
              <div className="round-n">R{r.n}</div>
              <div className="round-body">
                <div className="round-top">
                  <span className="round-dates">{r.dates}</span>
                  {isNext && <span className="tag next-tag">Next</span>}
                  {r.endurance && <span className="tag">Endurance Cup</span>}
                </div>
                <div className="round-name">{r.name}</div>
                <div className="muted">
                  {r.track} · {r.where}
                </div>
                <div className="round-meta">
                  <span className="round-length">{r.length}</span>
                  <span className="round-classes">
                    {CLASSES.map((c) =>
                      r.classes.includes(c.id) ? (
                        <ClassChip key={c.id} id={c.id} />
                      ) : (
                        <span key={c.id} className="chip off">
                          {c.short}
                        </span>
                      ),
                    )}
                  </span>
                </div>
                {r.note && <div className="entry-note">{r.note}</div>}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------- Glossary + quiz ---------- */

function Quiz({ best, setBest }: { best: number; setBest: (n: number) => void }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [started, setStarted] = useState(false)

  if (!started) {
    return (
      <section className="card">
        <h2>Quick quiz</h2>
        <p className="muted">
          {QUIZ.length} questions to check it is sticking. Best so far: {best}/{QUIZ.length}.
        </p>
        <button className="btn primary" onClick={() => setStarted(true)}>
          Start quiz
        </button>
      </section>
    )
  }

  if (i >= QUIZ.length) {
    return (
      <section className="card">
        <h2>
          {score}/{QUIZ.length}
        </h2>
        <p className="muted">
          {score === QUIZ.length
            ? 'Perfect. You speak IMSA.'
            : score >= QUIZ.length * 0.7
              ? 'Solid. A quick skim of the lessons you missed and you are set.'
              : 'Worth another pass through the lessons.'}
        </p>
        <button
          className="btn"
          onClick={() => {
            setI(0)
            setScore(0)
            setPicked(null)
          }}
        >
          Try again
        </button>
      </section>
    )
  }

  const q = QUIZ[i]
  const answered = picked !== null
  const next = () => {
    const newScore = score + (picked === q.answer ? 1 : 0)
    setScore(newScore)
    if (i + 1 >= QUIZ.length && newScore > best) setBest(newScore)
    setPicked(null)
    setI(i + 1)
  }
  return (
    <section className="card">
      <div className="eyebrow">
        Question {i + 1} of {QUIZ.length}
      </div>
      <h3 className="quiz-q">{q.q}</h3>
      <div className="options">
        {q.options.map((o, idx) => {
          let state = ''
          if (answered && idx === q.answer) state = 'right'
          else if (answered && idx === picked) state = 'wrong'
          return (
            <button
              key={o}
              className={`option ${state}`}
              disabled={answered}
              onClick={() => setPicked(idx)}
            >
              {o}
            </button>
          )
        })}
      </div>
      {answered && (
        <>
          <p className="why">
            <b>{picked === q.answer ? 'Correct.' : 'Not quite.'}</b> {q.why}
          </p>
          <button className="btn primary" onClick={next}>
            {i + 1 >= QUIZ.length ? 'See score' : 'Next question'}
          </button>
        </>
      )}
    </section>
  )
}

function Glossary({ best, setBest }: { best: number; setBest: (n: number) => void }) {
  const [q, setQ] = useState('')
  const terms = GLOSSARY.filter((t) => (t.term + ' ' + t.def).toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="stack">
      <header className="page-head">
        <h1>Glossary</h1>
        <p className="muted">The jargon the commentators will use, translated.</p>
      </header>
      <Quiz best={best} setBest={setBest} />
      <input
        className="search"
        type="search"
        placeholder="Search terms"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search glossary"
      />
      <dl className="glossary">
        {terms.map((t) => (
          <div key={t.term} className="term">
            <dt>{t.term}</dt>
            <dd>{t.def}</dd>
          </div>
        ))}
      </dl>
      {terms.length === 0 && <p className="empty">No terms match.</p>}
    </div>
  )
}

/* ---------- App ---------- */

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [done, setDone] = useStored<string[]>('pw.lessons', [])
  const [favs, setFavs] = useStored<string[]>('pw.favs', [])
  const [best, setBest] = useStored<number>('pw.quizBest', 0)
  const [openLesson, setOpenLesson] = useState<string | null>(null)

  const go = (t: Tab) => {
    setTab(t)
    if (t === 'learn') setOpenLesson(null)
    window.scrollTo(0, 0)
  }
  const goLesson = (id: string) => {
    setOpenLesson(id)
    setTab('learn')
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">24</span> Pit Wall
        </div>
        <nav className="tabs" aria-label="Sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab ${tab === t.id ? 'on' : ''}`}
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => go(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {tab === 'home' && <Home done={done} quizBest={best} favs={favs} go={go} openLesson={goLesson} />}
        {tab === 'learn' && <Learn done={done} setDone={setDone} open={openLesson} setOpen={setOpenLesson} />}
        {tab === 'classes' && <Classes go={go} />}
        {tab === 'grid' && <Grid favs={favs} setFavs={setFavs} />}
        {tab === 'season' && <Season />}
        {tab === 'glossary' && <Glossary best={best} setBest={setBest} />}
      </main>
    </div>
  )
}
