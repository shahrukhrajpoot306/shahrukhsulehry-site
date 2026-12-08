import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { waLink, whatsappUrl } from '../lib/links'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import { Arrow, Heading, Label, Reveal, Section } from '../components/ui'
import { track } from '../lib/track'

/* 01 — The problem */
export function Problem() {
  const p = site.problem
  return (
    <Section id="problem">
      <Label text={p.label} />
      <Heading>{p.heading}</Heading>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {p.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs text-warn">PROBLEM 0{i + 1}</p>
              <h3 className="mt-3 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-muted">{it.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-10 max-w-2xl text-lg text-ink/90">{p.closing}</p>
      </Reveal>
    </Section>
  )
}

/* Why work with me: four short cards in a row (two by two on phones) */
export function Why() {
  const w = site.why
  return (
    <Section id="why">
      <Label text={w.label} />
      <Heading>{w.heading}</Heading>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {w.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.06} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-surface p-4 sm:p-6">
              <p className="font-mono text-xs text-signal">0{i + 1}</p>
              <h3 className="mt-3 font-display text-base font-semibold sm:text-xl">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{it.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* Small mono tags on a service card */
function Tags({ tags }: { tags?: readonly string[] }) {
  if (!tags?.length) return null
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Covers">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] tracking-wide text-ink/70 uppercase">{t}</li>
      ))}
    </ul>
  )
}

/* Icons for the 'What I do' pills in the hero */
export const ICONS: Record<string, string> = {
  trend: 'M3 17l6-6 4 4 8-8M14 7h7v7',
  monitor: 'M3 4h18v12H3zM8 20h8M12 16v4',
  sparkles: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3',
  palette: 'M12 3a9 9 0 100 18c1 0 1.5-.8 1.5-1.5 0-1.2-1-1.5-1-2.5s.8-1.5 2-1.5H17a4 4 0 004-4c0-4.7-4-8.5-9-8.5zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01',
  search: 'M11 4a7 7 0 110 14 7 7 0 010-14zM21 21l-4.5-4.5',
  target: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 7a5 5 0 110 10 5 5 0 010-10zM12 11a1 1 0 110 2 1 1 0 010-2z',
}

/* 02 — Services: the packages plus a small agencies card (React Bits: SpotlightCard) */
export function Services() {
  const s = site.services
  return (
    <Section id="services">
      <Label text={s.label} />
      <Heading>{s.heading}</Heading>
      <p className="mt-5 max-w-2xl text-lg text-muted">{s.intro}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {s.packages.slice(0, 4).map((pk, i) => (
          <Reveal key={pk.title} delay={i * 0.06} className="h-full">
            <SpotlightCard
              spotlightColor="rgba(61, 220, 132, 0.3)"
              className="flex h-full flex-col !rounded-2xl !p-6 [--spotlight-card-surface:#14161A]"
            >
              <p className="font-mono text-xs text-signal">0{i + 1}</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-balance">{pk.title}</h3>
              <Tags tags={pk.tags} />
              <p className="mt-2 leading-relaxed text-muted">{pk.for}</p>
              <p className="mt-6 font-mono text-[11px] tracking-widest text-muted uppercase">What's included</p>
              <ul className="mt-3 space-y-2">
                {pk.includes.map((it) => (
                  <li key={it} className="flex gap-2 text-ink/90"><span className="text-signal" aria-hidden="true">✓</span>{it}</li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-[11px] tracking-widest text-muted uppercase">How it starts</p>
              <p className="mt-2 text-ink/90">{pk.starts}</p>
              <a
                href={waLink(pk.ask)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { location: `package_${i + 1}` })}
                className="mt-auto pt-8 text-sm font-semibold text-ink hover:text-signal"
              >
                {s.askCta} <Arrow />
              </a>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      {/* Any package after the first four: a wide card under the row */}
      {s.packages.slice(4).map((pk, j) => (
        <Reveal key={pk.title}>
          <div className="mt-4 grid gap-4 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center lg:gap-x-10">
            <div className="min-w-0">
              <p className="font-mono text-xs text-signal">{String(j + 5).padStart(2, '0')}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{pk.title}</h3>
              <Tags tags={pk.tags} />
              <p className="mt-2 leading-relaxed text-muted">{pk.for}</p>
              <p className="mt-2 text-sm text-ink/80">{pk.starts}</p>
            </div>
            <ul className="grid min-w-0 gap-2 sm:grid-cols-2">
              {pk.includes.map((it) => (
                <li key={it} className="flex gap-2 text-ink/90"><span className="text-signal" aria-hidden="true">✓</span>{it}</li>
              ))}
            </ul>
            <a href={waLink(pk.ask)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: `package_${j + 5}` })}
              className="text-sm font-semibold whitespace-nowrap text-ink hover:text-signal">
              {s.askCta} <Arrow />
            </a>
          </div>
        </Reveal>
      ))}
      <Reveal>
        <div className="mt-4 grid gap-2 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-x-8 sm:p-8">
          <div className="min-w-0">
            <p className="font-mono text-xs text-signal">{String(s.packages.length + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 font-display text-xl font-semibold">{s.agencies.title}</h3>
            <Tags tags={s.agencies.tags} />
            <p className="mt-2 leading-relaxed text-muted">{s.agencies.for}</p>
            <p className="mt-1 leading-relaxed text-ink/90">{s.agencies.get}</p>
          </div>
          <a href={waLink(s.agencies.ask)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'package_agencies' })}
            className="mt-4 text-sm font-semibold whitespace-nowrap text-ink hover:text-signal sm:mt-0">
            {s.askCta} <Arrow />
          </a>
        </div>
      </Reveal>
      <Reveal>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'services_card' })}
          className="mt-4 flex flex-col gap-3 rounded-2xl bg-signal p-6 text-bg transition hover:brightness-110 sm:flex-row sm:items-center sm:justify-between">
          <span>
            <span className="block font-display text-xl font-semibold">{s.helpCard.title}</span>
            <span className="mt-1 block text-bg/75">{s.helpCard.body}</span>
          </span>
          <span className="text-sm font-semibold whitespace-nowrap">{s.helpCard.cta} <Arrow /></span>
        </a>
      </Reveal>
    </Section>
  )
}

/* 02b — How I work: five steps (plain words + technical name) and the first 30 days */
export function Toolkit() {
  const t = site.toolkit
  return (
    <Section id="how">
      <Label text={t.label} />
      <Heading>{t.heading}</Heading>
      <p className="mt-5 max-w-2xl text-lg text-muted">{t.intro}</p>
      <ol className="mt-10 divide-y divide-line border-y border-line">
        {t.items.map((it, i) => (
          <li key={it.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_10rem_1fr] sm:gap-x-6">
            <span className="font-mono text-sm text-signal">0{i + 1}</span>
            <h3 className="font-display text-xl font-semibold">{it.title}</h3>
            <div className="min-w-0">
              <p className="leading-relaxed text-ink/85">{it.body}</p>
              <p className="mt-2 font-mono text-xs tracking-wide text-muted">{it.tech}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-12 rounded-3xl border border-line bg-surface p-6 sm:p-10">
        <h3 className="font-display text-2xl font-semibold">{t.first30.heading}</h3>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.first30.items.map((it) => (
            <li key={it.when} className="border-l-2 border-signal/60 pl-4">
              <p className="font-mono text-xs tracking-widest text-signal uppercase">{it.when}</p>
              <p className="mt-2 leading-relaxed text-ink/85">{it.what}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* 04 — Who I help: each card links to work in that sector */
export function Sectors() {
  const s = site.sectors
  const card = 'group flex h-full flex-col bg-bg p-6 transition-colors hover:bg-surface sm:p-8'
  return (
    <Section id="sectors">
      <Label text={s.label} />
      <Heading>{s.heading}</Heading>
      <p className="mt-5 max-w-2xl text-lg text-muted">{s.intro}</p>
      <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {s.items.map((it, i) => {
          const body = (
            <>
              <p className="font-mono text-xs text-muted group-hover:text-signal">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{it.body}</p>
              {it.link && <span className="mt-auto pt-6 text-sm font-semibold text-ink/80 group-hover:text-signal">{s.linkCta} <Arrow /></span>}
            </>
          )
          if (!it.link) return <div key={it.title} className={card}>{body}</div>
          if (it.link === 'whatsapp') {
            const ask = 'ask' in it ? it.ask : undefined
            return (
              <a key={it.title} href={ask ? waLink(ask) : whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'sectors_agencies' })} className={card}>
                <p className="font-mono text-xs text-muted group-hover:text-signal">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-display text-xl font-semibold">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{it.body}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-ink/80 group-hover:text-signal">{s.whatsappCta} <Arrow /></span>
              </a>
            )
          }
          const to = it.link.startsWith('/') ? it.link : `/work/${it.link}`
          return <Link key={it.title} to={to} onClick={() => track('case_study_click', { location: 'sectors', case: it.link })} className={card}>{body}</Link>
        })}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'sectors_card' })}
          className="flex h-full flex-col bg-signal p-6 text-bg transition hover:brightness-110 sm:col-span-2 sm:p-8 lg:col-span-3">
          <h3 className="font-display text-xl font-semibold">{s.otherCard.title}</h3>
          <p className="mt-2 leading-relaxed text-bg/75">{s.otherCard.body}</p>
          <span className="mt-auto pt-6 text-sm font-semibold">{s.otherCard.cta} <Arrow /></span>
        </a>
      </div>
    </Section>
  )
}
