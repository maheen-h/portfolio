import { Page, LinkedInButton } from '../components/Layout';
import { GpDemo } from '../components/GpDemo';
import { BTN_SOLID } from '../components/Bits';
import { site } from '../content/site';

/* The homepage: who I am, then my latest product, live. Everything else lives under Work. */
export default function Home() {
  return (
    <Page>
      <section aria-labelledby="hero-title" className="max-w-[60rem] pb-16 pt-16 sm:pb-20 sm:pt-24">
        <p className="text-[15px] text-muted">Product Manager · B2B SaaS and AI</p>
        <h1 id="hero-title" tabIndex={-1} className="display mt-3 text-[46px] font-semibold leading-[1] tracking-[-0.035em] outline-none sm:text-[64px]">
          Hi, I’m Maheen.
        </h1>
        <p className="mt-6 max-w-[46rem] text-[21px] font-medium leading-snug sm:text-[24px]">
          I build AI products that <span className="text-ledger">{site.mission}</span>
        </p>
        <p className="mt-4 max-w-[44rem] text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">{site.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className={BTN_SOLID}>See my work</a>
          <LinkedInButton tone="line" label="LinkedIn" />
        </div>
      </section>

      <section id="demo" aria-labelledby="demo-title" className="scroll-mt-20 border-t border-rule pt-12">
        <p className="text-[14px] font-medium text-ledger">Try my latest product</p>
        <h2 id="demo-title" className="display mt-4 text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[34px]">Global Pathways: route planning people can trust</h2>
        <p className="mt-3 max-w-[46rem] text-[16px] leading-relaxed text-muted">
          Helps people in emerging markets compare routes abroad by cost, career fit and family needs. Partners never influence the ranking. A working prototype with sample data, not live AI research.{' '}
          <a className="link text-ink/85" href="#work-global-pathways-ai">Read the case study</a>
        </p>
        <div className="mt-8"><GpDemo /></div>
      </section>
    </Page>
  );
}
