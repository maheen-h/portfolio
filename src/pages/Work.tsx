import { Page } from '../components/Layout';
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
      <header className="grid gap-8 pb-10 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-end lg:pb-14">
        <div className="lg:col-span-7">
          <h1 tabIndex={-1} className="display text-[46px] font-semibold leading-[1] outline-none sm:text-[64px]">Work</h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/80 sm:text-[18px]">
            Seven case studies. Three featured ones cover AI career planning, AI in education and certification; four more show student finances, B2B payments, a SaaS and ERP platform, and fund accounting automation.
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
          <ul className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:gap-x-10">
            {major.map((p) => <WorkCard key={p.slug} p={p} featured />)}
          </ul>
        </section>
      )}

      {supporting.length > 0 && (
        <section aria-labelledby="more-h" className="mt-20 border-t border-rule pt-10 sm:pt-12">
          <h2 id="more-h" className="display text-[26px] font-semibold sm:text-[30px]">More case studies</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {supporting.map((p) => <WorkCard key={p.slug} p={p} />)}
          </ul>
        </section>
      )}

      {shown.length === 0 && <p className="py-20 text-muted">No projects match this filter.</p>}
    </Page>
  );
}
