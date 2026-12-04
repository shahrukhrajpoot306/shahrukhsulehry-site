import LogoLoop from '../components/reactbits/LogoLoop'
import { toolIcons } from '../lib/toolIcons'
import { hasGap, site } from '../content/site'
import { whatsappUrl } from '../lib/links'
import { CtaLink, Heading, Label, Reveal, Section, WaIcon } from '../components/ui'

/* 05 — How we start */
export function Steps() {
  const s = site.steps
  return (
    <Section id="start">
      <Label text={s.label} />
      <Heading>{s.heading}</Heading>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {s.items.map((it, i) => (
          <Reveal as="li" key={it.title} delay={i * 0.08} className="relative h-full rounded-2xl border border-line p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-signal font-mono text-sm font-bold text-bg">
              {i + 1}
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold">{it.title}</h3>
            <p className="mt-2 text-muted">{it.body}</p>
          </Reveal>
        ))}
      </ol>
      <div className="mt-8">
        <CtaLink href={whatsappUrl} event="whatsapp_click" location="steps">
          <WaIcon /> {s.cta}
        </CtaLink>
      </div>
    </Section>
  )
}

/* 06 — My deal */
export function Deal() {
  const d = site.deal
  return (
    <Section id="deal">
      <div className="rounded-3xl border border-signal/30 bg-gradient-to-b from-signal/[0.07] to-transparent p-6 sm:p-12">
        <Label text={d.label} />
        <Heading>{d.heading}</Heading>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {d.items.map((it) => (
            <li key={it.title}>
              <p className="font-mono text-signal">✓</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/* 07 — Tools (React Bits: LogoLoop on an arc, centre item magnified) */
const GROUP_COLORS = ['#3DDC84', '#C792EA', '#5CC8FF', '#FFB547', '#FF7A90']

function ToolPill({ name, color }: { name: string; color: string }) {
  const icon = toolIcons[name]
  return (
    <span className="flex h-12 items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1 pr-5 pl-1.5 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur" style={{ boxShadow: `inset 0 0 0 1px ${color}22` }}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
        {icon ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d={icon.path} fill={`#${icon.hex}`} /></svg>
        ) : (
          <span className="font-mono text-xs font-bold text-bg">{name.slice(0, 2).toUpperCase()}</span>
        )}
      </span>
      <span className="text-base font-medium text-ink">{name}</span>
    </span>
  )
}

export function Tools() {
  const t = site.tools
  // Hide anything still waiting for confirmation; a group of points with none left is hidden too
  const groups = t.groups
    .map((g, gi) => ({
      ...g,
      color: GROUP_COLORS[gi],
      items: ('items' in g ? g.items : []).filter((x) => !hasGap(x)),
      also: 'also' in g ? g.also : [],
      points: 'points' in g ? g.points.filter((x) => !hasGap(x)) : null,
    }))
    .filter((g) => g.points === null || g.points.length > 0)
  const showsAi = groups.some((g) => g.points)
  // The moving loop shows real tools only (the ones with a brand mark)
  const logos = groups.flatMap((g) =>
    g.items.filter((name) => toolIcons[name]).map((name) => ({ node: <ToolPill name={name} color={g.color} />, title: name, ariaLabel: name })),
  )
  return (
    <section id="tools" aria-label={t.heading} className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[420px] max-w-4xl -translate-y-1/2 rounded-full bg-signal/10 blur-[120px]" />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs tracking-widest text-signal uppercase">{t.label}</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t.heading}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{showsAi ? t.intro : t.introWithoutAi}</p>
      </div>

      <div className="mt-8 h-[200px] sm:h-[240px]">
        <LogoLoop
          logos={logos}
          layout="arc"
          bend={0.3}
          speed={45}
          logoHeight={48}
          gap={20}
          focus={0.5}
          muted={0.2}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#0A0B0D"
          ariaLabel={t.heading}
        />
      </div>

      {/* Readable legend: the same tools, grouped */}
      <div className="mx-auto mt-6 grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {groups.map((g) => (
          <div key={g.title} className="border-t border-line pt-5">
            <h3 className="flex items-start gap-2 font-display text-lg font-semibold">
              <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: g.color }} />{g.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{g.body}</p>
            {g.items.length > 0 && <p className="mt-3 text-sm leading-relaxed text-ink/85">{g.items.join(' · ')}</p>}
            {g.also.length > 0 && <p className="mt-2 text-sm leading-relaxed text-muted">Also: {g.also.join(' · ')}</p>}
            {g.points && (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/85">
                {g.points.map((x) => <li key={x}>{x}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
