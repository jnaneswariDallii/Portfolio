
import { useState } from 'react';
import SectionHeading from '../components/SectionHealing.jsx';
import Reveal from '../components/Reveal.jsx';

const processSteps = [
  {
    n: '01',
    title: 'Understanding Requirements',
    text: 'Understand the project goals, requirements and expectations.'
  },
  {
    n: '02',
    title: 'Planning',
    text: 'Prepare a clear plan and decide the technologies to use.'
  },
  {
    n: '03',
    title: 'Design',
    text: 'Create a simple and user-friendly design.'
  },
  {
    n: '04',
    title: 'Development',
    text: 'Develop the application using suitable technologies.'
  },
  {
    n: '05',
    title: 'Testing',
    text: 'Test the application and fix errors.'
  },
  {
    n: '06',
    title: 'Launch',
    text: 'Deploy the project and make it available to users.'
  }
];

export default function Process() {
  const [active, setActive] = useState(0);

  const pct = ((active + 1) / processSteps.length) * 100;

  return (
    <section
      id="process"
      className="section"
      aria-labelledby="process-title"
    >
      <div className="container">

        <SectionHeading
          index="06"
          eyebrow="Process"
          id="process-title"
          title={<>How a project <em>moves</em> from brief to launch.</>}
        />

        <div
          className="process"
          style={{ '--progress': `${pct}%` }}
        >
          <div className="process__rail" aria-hidden="true">
            <span className="process__fill" />
          </div>

          <ol role="list" className="process__list">
            {processSteps.map((s, i) => (
              <Reveal
                as="li"
                key={s.n}
                delay={i * 0.04}
                className={`process__step ${
                  i <= active ? 'is-reached' : ''
                } ${i === active ? 'is-current' : ''}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
              >
                <span className="process__n">{s.n}</span>

                <h3 className="process__title">{s.title}</h3>

                <p className="process__text">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
