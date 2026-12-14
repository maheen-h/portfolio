import type { ReactNode } from 'react';
import { Page } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/Bits';
import { featuredDemo } from '../content/lab';
import { getProject } from '../content/projects';
import { site } from '../content/site';

function PageHeader({ title, children, wide }: { title: string; children?: ReactNode; wide?: boolean }) {
  return (
    <header className="enter pb-10 pt-14 sm:pt-20">
      <h1 tabIndex={-1} className="display text-[2.5rem] font-semibold leading-tight tracking-tight outline-none sm:text-[3.25rem]">{title}</h1>
      {children && <div className={`mt-4 ${wide ? 'max-w-[54rem]' : 'max-w-2xl'} text-[17px] leading-relaxed text-ink/85`}>{children}</div>}
    </header>
  );
}

/* ---------- Product Lab ---------- */


const highlights = [
  'Career planning: routes ranked by career fit, cost and funding gaps',
  'Personalized to each household’s finances, family and priorities',
  'Rankings that recalculate as inputs change, with the reasons shown',
  'A step-by-step roadmap and a downloadable report',
];

function FeaturedEntry() {
  const d = featuredDemo;
  const related = d.relatedSlug ? getProject(d.relatedSlug) : undefined;
  return (
    <div className="grid gap-6 rounded-[10px] border border-ledger/40 bg-tile p-6 sm:p-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
      <div>
        <p className="text-[14px] font-medium text-ledger">{d.label}</p>
        <h3 className="display mt-4 text-[1.75rem] font-semibold leading-tight tracking-tight">{d.name}</h3>
        <ul className="mt-6 space-y-2.5 text-[15px] text-ink/85" aria-label="What it shows">
          {highlights.map((h) => (
            <li key={h} className="flex gap-3"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ledger" aria-hidden="true" />{h}</li>
          ))}
        </ul>
      </div>
      <div className="text-[15px] leading-relaxed">
        <p>{d.description}</p>
        <p className="mt-4 text-muted">{d.scope}</p>
        {related && (
          <p className="mt-4">Related case study: <a className="link font-medium" href={`#work-${related.slug}`}>{related.org}</a></p>
        )}
        <div className="mt-6"><ButtonLink href={d.href}>Open the prototype</ButtonLink></div>
      </div>
    </div>
  );
}

function IntegrationEntry() {
  return (
    <div className="mt-6 grid gap-6 rounded-[10px] border border-rule bg-sheet p-6 sm:p-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
      <div>
        <p className="text-[14px] font-medium text-ledger">Integration and AI agent</p>
        <h3 className="display mt-4 text-[1.75rem] font-semibold leading-tight tracking-tight">Rolling out a certification path for new hires</h3>
        <ul className="mt-6 space-y-2.5 text-[15px] text-ink/85" aria-label="What it shows">
          {['HR system to learning platform, matched on employee ID', 'Tested end to end in Postman, failure cases included', 'xAPI completions and a progress report with recommendations', 'An AI agent on the same API through MCP'].map((h) => (
            <li key={h} className="flex gap-3"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ledger" aria-hidden="true" />{h}</li>
          ))}
        </ul>
      </div>
      <div className="text-[15px] leading-relaxed">
        <p>A practice implementation: new project managers are found in the HR system, enrolled in a PMP certification path, tracked with xAPI and followed up when they stall. Then the same flow runs from one plain-English request to an AI agent.</p>
        <p className="mt-4 text-muted">Fictional company and data. I designed and tested the integration and set up the agent; the practice API code was written with Claude.</p>
        <div className="mt-6"><ButtonLink href="#lab-integration">Read the build</ButtonLink></div>
      </div>
    </div>
  );
}

export function Lab() {
  return (
    <Page>
      <PageHeader title="Product Lab" />
      <FeaturedEntry />
      <IntegrationEntry />
    </Page>
  );
}

/* ---------- About ---------- */

const traits = [
  { title: 'A founder’s speed to prototype', where: 'Global Pathways AI', text: 'Hired and led a team of 10+ to an internal MVP in 16 weeks. Prototyped a relocation cost and funding-gap planner in Lovable in about an hour, so engineering could react to something real.' },
  { title: 'A designer’s obsession with customers', where: 'Jetsweat, B&M Distributor and Golden Gate University', text: 'UX and UI across web, iOS and Android. Customer interviews, usability tests and drop-off analysis before roadmaps. Research with faculty across APAC and the Americas before an AI recommendation.' },
  { title: 'An accountant’s eye for revenue', where: 'PwC and Citco', text: 'Fund accounting for $2B+ in private equity and real estate funds, from capital calls to NAV reporting. I automated fund accounting on an AWS-based system and cut processing time by 60%. I know how money moves through a business, and where it leaks.' },
];


const skills: [string, string][] = [
  ['Product and solutions', 'Product discovery, user research, requirements and PRDs, roadmapping and prioritization, UAT and rollout, customer onboarding, usability and A/B testing, funnel analysis, KPIs and OKRs, Agile and Scrum'],
  ['Technology and tools', 'REST APIs, LLMs and RAG, AI evals, Jira, Confluence, Figma, Lovable, Excel'],
  ['Finance and payments', 'Stripe payments and checkout, PE and real estate fund accounting, NAV, treasury, IFRS and GAAP'],
];

export function About() {
  return (
    <Page>
      <PageHeader title="About" wide>
        <p>I build AI products that turn complex information into clear decisions. I work on B2B SaaS, hands-on from customer discovery to requirements, delivery and rollout.</p><p className="mt-4">Three habits shape how I work.</p>
      </PageHeader>
      <ul className="grid gap-4 md:grid-cols-3" aria-label="How I work">
        {traits.map((t, i) => (
          <li key={t.title} className="reveal-li rounded-[10px] border border-rule bg-sheet p-6 enter" style={{ animationDelay: `${300 + i * 120}ms` }}>
            <h2 className="display text-[1.25rem] font-semibold leading-snug">{t.title}</h2>
            <p className="mt-1 text-[13.5px] text-ledger">{t.where}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{t.text}</p>
          </li>
        ))}
      </ul>
      <section className="mt-16 border-t border-rule pt-10" aria-labelledby="skills-h">
        <h2 id="skills-h" className="display text-[26px] font-semibold">Skills</h2>
        <dl className="mt-6 grid gap-5 md:grid-cols-3">
          {skills.map(([k, v]) => (
            <div key={k} className="rounded-[10px] border border-rule bg-sheet p-6">
              <dt className="text-[15px] font-semibold">{k}</dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-ink/85">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16 grid gap-10 border-t border-rule pt-10 md:grid-cols-[3fr_2fr]" aria-label="Education and credentials">
        <div>
          <h2 className="font-serif text-xl font-semibold">Education</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li><span className="font-medium">Master of Science in IT Management</span>, Golden Gate University, 2024 to 2026. 4.0 GPA.</li>
            <li><span className="font-medium">Bachelor of Business Administration, Finance</span>, University of Toronto, 2012 to 2016.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-xl font-semibold">Credentials</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li><span className="font-medium">Certified Scrum Product Owner (CSPO)</span>, Scrum Alliance.</li>
            <li><span className="font-medium">Passed CFA Level I</span>, CFA Institute.</li>
          </ul>
        </div>
      </section>
    </Page>
  );
}

/* ---------- Contact ---------- */

export function Contact() {
  return (
    <Page>
      <PageHeader title="Connect">
        <p>The best way to reach me is on LinkedIn. I’m open to product manager roles on B2B SaaS and AI products.</p>
      </PageHeader>
      <ButtonLink href={site.linkedin} external>Message me on LinkedIn</ButtonLink>
      <p className="mt-4 text-[14px] text-muted">linkedin.com/in/mhassan05</p>
    </Page>
  );
}

export function NotFound() {
  return (
    <Page>
      <PageHeader title="Page not found">
        <p>That page doesn’t exist. Try the <a className="link" href="#work">work</a> or go back to the <a className="link" href="#">homepage</a>.</p>
      </PageHeader>
    </Page>
  );
}
