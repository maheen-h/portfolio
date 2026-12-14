import { Page } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { ProjectPanel } from '../components/Visuals';
import { FilterChips, matches, useProjectFilter } from '../components/Projects';
import { projects } from '../content/projects';
import type { CaseStudy } from '../content/types';

/** A case-study card: the visual, then the essentials a hiring manager needs. */
function WorkCard({ p, featured }: { p: CaseStudy; featured?: boolean }) {
  const rows: [string, string][] = featured
    ? [['Problem', p.card.problem], ['My role', p.card.role], ['Key decision', p.card.decision]]
    : [['Problem', p.card.problem], ['My role', p.card.role]];
  return (
    <li className="flex">
      <article className="flex w-full flex-col">
        <a href={`#work-${p.slug}`} className="card block" tabIndex={-1} aria-hidden="true">
          <ProjectPanel p={p} ratio={featured ? '4 / 3' : '16 / 10'} />
        </a>
        <div className="mt-4 flex items-baseline justify-between gap-4 text-[13.5px] text-muted">
          <span>{p.org}</span><span className="tnum">{p.year}</span>
        </div>
        <h3 className={`display mt-1.5 font-semibold leading-[1.15] tracking-[-0.02em] ${featured ? 'text-[23px]' : 'text-[19px]'}`}>
          <a href={`#work-${p.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">{p.title}</a>
        </h3>
        <dl className="mt-4 space-y-3 text-[14.5px] leading-relaxed">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[13px] text-muted">{k}</dt>
              <dd className="text-ink/85">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 rounded-[6px] bg-ledger-wash px-4 py-3 text-[14.5px] leading-relaxed">
          <p className="text-[13px] font-medium text-ledger">Outcome</p>
          <p className="font-medium">{p.card.outcome}</p>
        </div>
        <a href={`#work-${p.slug}`} aria-label={`Read the ${p.org} case study`} className="mt-5 inline-flex min-h-11 items-center self-start text-[14.5px] font-medium text-ledger hover:underline lg:mt-auto lg:pt-5">
          Read the case study
        </a>
      </article>
    </li>
  );
}

export default function Work() {
  const [filter, setFilter] = useProjectFilter();
  const shown = projects.filter((p) => matches(p, filter));
  const major = shown.filter((p) => p.tier === 'major');
  const supporting = shown.filter((p) => p.tier === 'supporting');

  return (
    <Page>
      <header className="enter grid gap-8 pb-10 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-end lg:pb-14">
        <div className="lg:col-span-7">
          <h1 tabIndex={-1} className="display text-[46px] font-semibold leading-[1] outline-none sm:text-[64px]">Work</h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/80 sm:text-[18px]">
            Case studies from discovery to rollout, plus two builds you can try.
          </p>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <FilterChips value={filter} onChange={setFilter} count={shown.length} />
          {/* Visible feedback: the first project fits every filter, so the top of the list alone doesn't show a change */}
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Showing {shown.length} of {projects.length} projects
            {filter !== 'all' && shown.length > 0 && (
              <>
                {': '}
                {shown.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && ', '}
                    <a href={`#work-${p.slug}`} className="link text-ink/90">{p.org}</a>
                  </span>
                ))}
              </>
            )}
          </p>
        </div>
      </header>

      {major.length > 0 && (
        <section aria-labelledby="featured-h" className="border-t border-rule pt-10 sm:pt-12">
          <h2 id="featured-h" className="display text-[26px] font-semibold sm:text-[30px]">Featured case studies</h2>
          <Reveal>
            <ul className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:gap-x-10">
              {major.map((p) => <WorkCard key={p.slug} p={p} featured />)}
            </ul>
          </Reveal>
        </section>
      )}

      {filter === 'all' && (
        <section aria-labelledby="builds-h" className="mt-20 border-t border-rule pt-10 sm:pt-12">
          <h2 id="builds-h" className="display text-[26px] font-semibold sm:text-[30px]">Builds you can try</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <a href="#lab-global-pathways" className="rounded-[10px] border border-rule bg-sheet p-6 transition-colors hover:border-ledger/60 sm:p-8">
              <p className="text-[14px] font-medium text-ledger">Interactive demo</p>
              <h3 className="display mt-4 text-[22px] font-semibold leading-tight">Global Pathways: route planning people can trust</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/80">Compare routes abroad by cost, career fit and family needs. Runs live on the homepage.</p>
              <p className="mt-5 text-[14.5px] font-medium text-ledger">Try the demo</p>
            </a>
            <a href="#lab-integration" className="rounded-[10px] border border-rule bg-sheet p-6 transition-colors hover:border-ledger/60 sm:p-8">
              <p className="text-[14px] font-medium text-ledger">Integration and AI agent</p>
              <h3 className="display mt-4 text-[22px] font-semibold leading-tight">An HR-to-learning-platform integration with an AI agent</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/80">Tested end to end in Postman, then connected to Claude through MCP. A practice build with fictional data.</p>
              <p className="mt-5 text-[14.5px] font-medium text-ledger">Read the build</p>
            </a>
          </div>
        </section>
      )}

      {supporting.length > 0 && (
        <section aria-labelledby="more-h" className="mt-20 border-t border-rule pt-10 sm:pt-12">
          <h2 id="more-h" className="display text-[26px] font-semibold sm:text-[30px]">More case studies</h2>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {supporting.map((p) => (
              <li key={p.slug}>
                <a href={`#work-${p.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-6">
                  <span className="text-[14px] text-muted">{p.org}</span>
                  <span className="text-[17px] font-medium leading-snug group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{p.title}</span>
                  <span className="tnum text-[14px] text-muted">{p.year}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {shown.length === 0 && <p className="py-20 text-muted">No projects match this filter.</p>}
    </Page>
  );
}
