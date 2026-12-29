import { Link } from 'react-router-dom'
import { caseStudies, filled, site } from '../content/site'
import { waLink } from '../lib/links'
import { useSeo } from '../lib/useSeo'
import { track } from '../lib/track'
import { Arrow, Container, CtaLink, Section, WaIcon } from '../components/ui'
import { Testimonials } from '../sections/About'

/** /real-estate — the deep page for brokerages and developers. Text lives in site.realEstate. */
export default function RealEstate() {
  const r = site.realEstate
  useSeo(r.seoTitle, r.seoDescription, '/real-estate', r.ogTitle, r.ogDescription)
  const cs = caseStudies.find((c) => c.slug === r.caseSlug)!
  const roles = site.experience.roles.filter((x) => (r.roles as readonly string[]).includes(x.company))
  const wa = waLink(r.whatsappMessage)
  return (
    <>
      <section className="pt-28 pb-8 sm:pt-36">
        <Container>
          <Link to="/" className="font-mono text-xs text-muted hover:text-ink">← Home</Link>
          <p className="mt-8 font-mono text-xs tracking-widest text-signal uppercase">{r.label}</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{r.heading}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{r.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaLink href={wa} event="whatsapp_click" location="real_estate"><WaIcon /> {r.cta}</CtaLink>
            <CtaLink href={site.contact.cvUrl} event="cv_download" location="real_estate" variant="ghost">{site.hero.ctaCv}</CtaLink>
          </div>
        </Container>
      </section>

      {/* The pitch */}
      <Section id="approach">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{r.pitchHeading}</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/85">{r.pitch}</p>
      </Section>

      {/* Featured case study */}
      <Section id="case">
        <Link to={`/work/${cs.slug}`} onClick={() => track('case_study_click', { location: 'real_estate', case: cs.slug })}
          className="group block rounded-3xl border border-signal/30 bg-signal/[0.05] p-6 transition-colors hover:bg-signal/[0.09] sm:p-10">
          <p className="font-mono text-xs tracking-widest text-signal uppercase">{r.featured.tag}</p>
          <p className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{r.featured.title}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{r.featured.summary}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {r.featured.stats.map((x) => (
              <div key={x.label}>
                <dt className="font-mono text-[11px] tracking-widest text-muted uppercase">{x.label}</dt>
                <dd className="mt-1 font-display text-xl font-semibold">{x.value}</dd>
              </div>
            ))}
          </dl>
          <span className="mt-8 inline-block text-sm font-semibold group-hover:text-signal">{site.work.cta} <Arrow /></span>
        </Link>
      </Section>

      {/* In-house roles */}
      <Section id="roles">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{r.rolesHeading}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {roles.map((x) => (
            <div key={x.company} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs text-muted">{x.dates}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{x.company}</h3>
              {'steps' in x ? (
                x.steps.map((st) => (
                  <p key={st.title} className="text-ink/80">{st.title} <span className="font-mono text-sm text-muted">· {st.dates}</span></p>
                ))
              ) : (
                <p className="text-ink/80">{x.title}</p>
              )}
              <p className="mt-4 leading-relaxed text-muted">{filled(x.highlight)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* What I do */}
      <Section id="services">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{r.doHeading}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {r.doItems.map((it) => (
            <li key={it} className="flex gap-3 rounded-2xl border border-line p-5 leading-relaxed text-ink/90">
              <span className="text-signal" aria-hidden="true">✓</span>{it}
            </li>
          ))}
        </ul>
      </Section>

      <Testimonials sector="Real estate" heading={r.testimonialsHeading} />

      <Section id="contact">
        <div className="rounded-3xl border border-signal/30 bg-signal/[0.06] p-8 sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{r.ctaHeading}</h2>
          <p className="mt-3 text-lg text-ink/85">{r.ctaText}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaLink href={wa} event="whatsapp_click" location="real_estate_cta"><WaIcon /> WhatsApp me</CtaLink>
            <CtaLink href={site.contact.cvUrl} event="cv_download" location="real_estate_cta" variant="ghost">{site.hero.ctaCv}</CtaLink>
          </div>
        </div>
      </Section>
    </>
  )
}
