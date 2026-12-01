import type { ReactNode } from 'react';
import { Page } from '../components/Layout';
import { ButtonLink } from '../components/Bits';
import { demos, featuredDemo, type Demo } from '../content/lab';
import { getProject } from '../content/projects';
import { site } from '../content/site';

function PageHeader({ title, children, wide }: { title: string; children?: ReactNode; wide?: boolean }) {
  return (
    <header className="pb-10 pt-14 sm:pt-20">
      <h1 tabIndex={-1} className="display text-[2.5rem] font-semibold leading-tight tracking-tight outline-none sm:text-[3.25rem]">{title}</h1>
      {children && <div className={`mt-4 ${wide ? 'max-w-[54rem]' : 'max-w-2xl'} text-[17px] leading-relaxed text-ink/85`}>{children}</div>}
    </header>
  );
}

/* ---------- Product Lab ---------- */

function DemoEntry({ d }: { d: Demo }) {
  const related = d.relatedSlug ? getProject(d.relatedSlug) : undefined;
  return (
    <li className="grid gap-6 border-t border-rule py-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
      <div>
        <h3 className="display text-[1.75rem] font-semibold tracking-tight">{d.name}</h3>
        <p className="mt-3 font-serif text-[1.15rem] italic leading-snug text-ledger">{d.principle}</p>
      </div>
      <div className="text-[15px] leading-relaxed">
        <p>{d.what}</p>
        <p className="mt-4 text-muted">{d.provenanceLong}</p>
        {related && (
          <p className="mt-4">Related case study: <a className="link font-medium" href={`#work-${related.slug}`}>{related.org}</a></p>
        )}
        <p className="mt-5 inline-block rounded-full border border-dashed border-ink/30 px-3 py-1 text-[13px] text-muted">In build for the next release</p>
      </div>
    </li>
  );
}

function FeaturedEntry() {
  const d = featuredDemo;
  const related = d.relatedSlug ? getProject(d.relatedSlug) : undefined;
  return (
    <div className="grid gap-6 rounded-[10px] border border-ledger/40 bg-tile p-6 sm:p-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
      <div>
        <p className="inline-block rounded-full bg-ledger px-3 py-1 text-[13px] font-medium text-night">{d.label}</p>
        <h3 className="display mt-4 text-[1.75rem] font-semibold leading-tight tracking-tight">{d.name}</h3>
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

export function Lab() {
  const original = demos.filter((d) => d.provenance === 'original');
  const rebuilt = demos.filter((d) => d.provenance === 'reconstructed');
  return (
    <Page>
      <PageHeader title="Product Lab">
        <p>Interactive demos, each built to make one product principle tangible. I keep two kinds apart: implementations based on original work, and demos rebuilt for this site to show how I think.</p>
      </PageHeader>
      <section aria-labelledby="featured" className="mb-12">
        <h2 id="featured" className="pb-2 font-serif text-xl font-semibold">Featured</h2>
        <FeaturedEntry />
      </section>
      <section aria-labelledby="original">
        <h2 id="original" className="pb-2 font-serif text-xl font-semibold">Based on original work</h2>
        <ul>{original.map((d) => <DemoEntry key={d.id} d={d} />)}</ul>
      </section>
      <section className="mt-12" aria-labelledby="rebuilt">
        <h2 id="rebuilt" className="pb-2 font-serif text-xl font-semibold">Rebuilt for this site</h2>
        <ul>{rebuilt.map((d) => <DemoEntry key={d.id} d={d} />)}</ul>
      </section>
    </Page>
  );
}

/* ---------- About ---------- */

const traits = [
  { title: 'An accountant’s eye for revenue', where: 'PwC and Citco', text: 'Fund accounting for $2B+ in private equity and real estate funds, from capital calls to NAV reporting. I automated fund accounting on an AWS-based system and cut processing time by 60%. I know how money moves through a business, and where it leaks.' },
  { title: 'A founder’s speed to prototype', where: 'Global Pathways AI and the Product Lab', text: 'Hired and led a team of 10+ to an internal MVP in 16 weeks. Prototyped a relocation cost and funding-gap planner in Lovable in about an hour, so engineering could react to something real.' },
  { title: 'A designer’s obsession with customers', where: 'Jetsweat, B&M Distributor and Golden Gate University', text: 'UX and UI across web, iOS and Android. Customer interviews, usability tests and drop-off analysis before roadmaps. Research with faculty across APAC and the Americas before an AI recommendation.' },
];


export function About() {
  return (
    <Page>
      <PageHeader title="About" wide>
        <p>I turn complex money workflows into effortless products: AI-powered products and cloud-based SaaS platforms that simplify B2B and B2C financial planning and payments.</p><p className="mt-4">Six years across product and finance gave me three habits, each from a different chapter.</p>
      </PageHeader>
      <ul className="grid gap-4 md:grid-cols-3" aria-label="How I work">
        {traits.map((t) => (
          <li key={t.title} className="rounded-[10px] border border-rule bg-sheet p-6">
            <h2 className="display text-[1.25rem] font-semibold leading-snug">{t.title}</h2>
            <p className="mt-1 text-[13.5px] text-ledger">{t.where}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{t.text}</p>
          </li>
        ))}
      </ul>
      <section className="mt-16 border-t border-rule pt-10" aria-labelledby="tech-h">
        <h2 id="tech-h" className="display text-[26px] font-semibold">How I’ve worked with technology</h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">What I led or used alongside engineering teams, kept separate from what I built myself.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-[10px] border border-rule bg-sheet p-6">
            <h3 className="text-[15px] font-semibold">Led, oversaw or worked with</h3>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/85">
              <li><span className="font-medium text-ink">AI/ML model training and evaluation.</span> Built synthetic personas and evaluation datasets, and oversaw the engineering team’s model training and AI evals at Global Pathways AI.</li>
              <li><span className="font-medium text-ink">LLMs, RAG and API integrations.</span> The AI matching engine at Global Pathways AI that ranks pathways by financial ROI and fit.</li>
              <li><span className="font-medium text-ink">LLMs, generative AI tools and APIs.</span> Led their integration into product workflows with engineers at Global Pathways AI.</li>
              <li><span className="font-medium text-ink">Claude and OpenAI APIs.</span> Product owner on the PMI team’s working multi-agent build.</li>
              <li><span className="font-medium text-ink">AWS-based financial platforms.</span> Used daily for fund operations at Citco.</li>
            </ul>
          </div>
          <div className="rounded-[10px] border border-rule bg-sheet p-6">
            <h3 className="text-[15px] font-semibold">Built myself</h3>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/85">
              <li><span className="font-medium text-ink">Fund accounting automation.</span> Automated fund accounting on an AWS-based system at Citco, cutting processing time by 60%.</li>
              <li><span className="font-medium text-ink">A relocation planning prototype.</span> Built in Lovable to model costs and funding gaps across relocation routes; now in the <a className="link" href="#lab-global-pathways">Product Lab</a>.</li>
              <li><span className="font-medium text-ink">A brand-voice agent.</span> A Claude skill I wrote and use with Canva through a connector.</li>
              <li><span className="font-medium text-ink">UX and UI designs.</span> Web, iOS and Android designs for Jetsweat.</li>
            </ul>
          </div>
        </div>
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
      <PageHeader title="Contact">
        <p>The best way to reach me is on LinkedIn. I’m open to product manager roles on AI, SaaS and cloud products, especially in financial planning, payments and FinTech.</p>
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
