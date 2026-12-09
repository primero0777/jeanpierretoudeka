import SectionHead from '../components/SectionHead.jsx'
import { education, art, associative, leadership } from '../data/education'

function Rows({ items, title }) {
  return (
    <ul className="rows" data-stagger>
      {items.map((it) => (
        <li key={it.title}>
          <p className="row-period">{it.period}</p>
          <div>
            <h4>{title(it)}</h4>
            <p>{it.text || it.place}</p>
            {it.points && it.points.length > 0 && (
              <ul className="row-points">{it.points.map((p) => <li key={p}>{p}</li>)}</ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Education() {
  return (
    <section className="section alt" id="formation">
      <div className="wrap">
        <SectionHead num="04" label="Formation, art et engagement" lines={['Les fondations', 'du métier.']} />
        <div className="edu-grid">
          <div>
            <h3 className="col-title">Formation</h3>
            <Rows items={education} title={(e) => e.title} />
            <h3 className="col-title spaced">Arts plastiques</h3>
            <Rows items={art} title={(a) => a.title} />
          </div>
          <div>
            <h3 className="col-title">Vie associative</h3>
            <p className="col-intro" data-reveal>{associative}</p>
            <Rows items={leadership.map((l) => ({ ...l, title: l.org, text: `${l.role}. ${l.text}` }))} title={(l) => l.title} />
            <dl className="mini" data-reveal>
              <div><dt>Langues</dt><dd>Français, langue de travail. Anglais, niveau scolaire.</dd></div>
              <div><dt>Centres d'intérêt</dt><dd>Sport, musique, lecture.</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
