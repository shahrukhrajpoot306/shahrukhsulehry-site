import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { caseStudies, filled, site, visibleCases } from '../content/site'
import NotFound from './NotFound'
import { whatsappUrl } from '../lib/links'
import { useSeo } from '../lib/useSeo'
import { Container, CtaLink, Reveal, WaIcon } from '../components/ui'

export default function CaseStudy() {
  const { slug } = useParams()
  const cs = caseStudies.find((c) => c.slug === slug)
  if (!cs) return <NotFound />
  return <CaseStudyPage cs={cs} />
}

/** Label/value pairs, hiding any value still waiting for real information. */
function Facts({ items, caption, big }: { items: { label: string; value: string }[]; caption: string; big?: boolean }) {
  const shown = items.map((x) => ({ ...x, value: filled(x.value) })).filter((x) => x.value)
  return (
    <section aria-label={caption}>
      <p className="font-mono text-xs tracking-widest text-muted uppercase">{caption}</p>
      <dl className={`mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${big ? (shown.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3') : 'sm:grid-cols-2'}`}>
        {shown.map((x, i) => (
          // an odd last item in the two-column list fills the row, so no empty grey cell shows
          <div key={x.label} className={`bg-bg p-5 ${!big && shown.length % 2 && i === shown.length - 1 ? 'sm:col-span-2' : ''}`}>
            <dt className="font-mono text-[11px] tracking-widest text-muted uppercase">{x.label}</dt>
            <dd className={big ? 'mt-2 font-display text-xl font-semibold text-balance' : 'mt-1 text-ink/90'}>{x.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">{heading}</h2>
        {children}
      </section>
    </Reveal>
  )
}

function CaseStudyPage({ cs }: { cs: (typeof caseStudies)[number] }) {
  useSeo(cs.seoTitle, cs.seoDescription, `/work/${cs.slug}`, cs.ogTitle, cs.ogDescription)
  const results = cs.results.map((r) => ({ ...r, before: filled(r.before), after: filled(r.after) })).filter((r) => r.after)
  const hasBefore = results.some((r) => r.before)
  const measured = cs.measured.map(filled).filter(Boolean)
  return (
    <article className="pt-28 pb-20 sm:pt-36">
      <Container className="max-w-4xl">
        <Link to="/#work" className="font-mono text-xs text-muted hover:text-ink">← Back</Link>
        <p className="mt-8 font-mono text-xs tracking-widest text-signal uppercase">{cs.eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{cs.title}</h1>

        <div className="mt-12 grid gap-10">
          <Facts items={cs.glance} caption="At a glance" big />
          <Facts items={cs.snapshot} caption="Snapshot" />
        </div>

        {cs.sections.map((s) => {
          const paragraphs = s.paragraphs?.map(filled).filter(Boolean) ?? []
          const bullets = s.bullets?.map(filled).filter(Boolean) ?? []
          const steps = s.steps?.map((x) => ({ ...x, body: filled(x.body) })).filter((x) => x.body) ?? []
          if (!paragraphs.length && !bullets.length && !steps.length) return null
          return (
            <Block key={s.heading} heading={s.heading}>
              {paragraphs.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed text-ink/85">{p}</p>)}
              {bullets.length > 0 && (
                <ul className="mt-5 space-y-4">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-ink/85">
                      <span className="mt-1 font-mono text-signal" aria-hidden="true">→</span><span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {steps.length > 0 && (
                <ol className="mt-6 grid gap-6">
                  {steps.map((x, i) => (
                    <li key={x.title} className="border-l border-signal/40 pl-5">
                      <h3 className="font-display text-lg font-semibold"><span className="font-mono text-sm text-signal">{i + 1}.</span> {x.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink/85">{x.body}</p>
                    </li>
                  ))}
                </ol>
              )}
            </Block>
          )
        })}

        <Block heading="Results">
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left">
              <thead className="border-b border-line font-mono text-[11px] tracking-widest text-muted uppercase">
                <tr>
                  <th scope="col" className="p-4 font-normal">Metric</th>
                  {hasBefore && <th scope="col" className="p-4 font-normal">Before</th>}
                  <th scope="col" className="p-4 font-normal">{hasBefore ? 'After' : 'Result'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {results.map((r) => (
                  <tr key={r.metric}>
                    <th scope="row" className="p-4 text-sm font-normal text-muted">{r.metric}</th>
                    {hasBefore && <td className="p-4 text-ink/80">{r.before || '–'}</td>}
                    <td className="p-4 font-display text-lg font-semibold">{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {measured.length > 0 && (
            <div className="mt-6">
              <h3 className="font-mono text-xs tracking-widest text-muted uppercase">How I measured it</h3>
              <p className="mt-2 leading-relaxed text-ink/85">{measured.join(' ')}</p>
            </div>
          )}
        </Block>

        {filled(cs.learned) ? (
          <Block heading="What I learned">
            <p className="mt-4 text-lg leading-relaxed text-ink/85">{filled(cs.learned)}</p>
            {cs.moreLink && (
              <Link to={cs.moreLink.href} className="mt-6 inline-block text-sm font-semibold hover:text-signal">{cs.moreLink.label} →</Link>
            )}
          </Block>
        ) : cs.moreLink && (
          <Link to={cs.moreLink.href} className="mt-10 inline-block text-sm font-semibold hover:text-signal">{cs.moreLink.label} →</Link>
        )}

        <div className="mt-16 rounded-3xl border border-signal/30 bg-signal/[0.06] p-8 sm:p-12">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{cs.cta}</h2>
          {filled(cs.ctaText) && <p className="mt-3 text-lg text-ink/85">{filled(cs.ctaText)}</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <CtaLink href={whatsappUrl} event="whatsapp_click" location="case_study"><WaIcon /> WhatsApp me</CtaLink>
            <CtaLink href={site.contact.cvUrl} event="cv_download" location="case_study" variant="ghost">{site.hero.ctaCv}</CtaLink>
          </div>
        </div>

        {/* Links to the other case studies (helps visitors and Google find every page) */}
        <nav aria-label="More case studies" className="mt-20">
          <h2 className="font-mono text-xs tracking-widest text-muted uppercase">More work</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {visibleCases.filter((c) => c.slug !== cs.slug).map((c) => (
              <li key={c.slug}>
                <Link to={`/work/${c.slug}`} className="block h-full rounded-2xl border border-line p-5 transition-colors hover:border-signal/50">
                  <span className="font-mono text-[11px] tracking-widest text-signal uppercase">{c.industry}</span>
                  <span className="mt-2 block font-display text-lg font-semibold text-balance">{c.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </article>
  )
}
