import { Page, LinkedInButton } from '../components/Layout';
import { GpDemo } from '../components/GpDemo';
import { BTN_SOLID } from '../components/Bits';
import { site } from '../content/site';
import { Reveal, stagger } from '../components/Reveal';

const proof = [
  { figure: '16 wks', label: 'concept to first internal release', href: '#work-global-pathways-ai' },
  { figure: '40+', label: 'courses after an AI pilot I led', href: '#work-ggu-edvisor-ai' },
  { figure: '60%', label: 'shorter reporting cycle I automated', href: '#work-citco' },
];

/* The homepage: who I am, then my latest product, live. Everything else lives under Work. */
export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        {/* Soft coral glow and a fading dot grid behind the intro */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="breathe absolute left-1/2 top-[-18rem] h-[44rem] w-[64rem] rounded-full bg-[radial-gradient(closest-side,rgba(239,106,78,.22),rgba(239,106,78,0))]" />
          <div className="absolute inset-0 opacity-[.35] [background-image:radial-gradient(rgba(242,237,229,.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        </div>
        <Page>
          <div className="relative mx-auto max-w-[52rem] pb-14 pt-20 text-center sm:pb-16 sm:pt-28">
            <p className="enter text-[15px] text-muted" style={stagger(0)}>Product Manager · B2B SaaS and AI</p>
            <h1 id="hero-title" tabIndex={-1} className="display mt-4 text-[54px] font-semibold leading-[1] tracking-[-0.035em] outline-none sm:text-[78px]">
              <span className="mask"><span style={{ animationDelay: '150ms' }}>Hi, I’m</span></span>{' '}
              <span className="mask from-below"><em style={{ animationDelay: '350ms' }} className="inline-block font-serif font-normal italic tracking-[-0.01em] text-ledger">Maheen.</em></span>
            </h1>
            <p style={{ animationDelay: '650ms' }} className="float-in mx-auto mt-7 max-w-[40rem] text-[21px] font-medium leading-snug sm:text-[25px]">
              I build AI products that turn complex information into clear decisions.
            </p>
            <p style={{ animationDelay: '850ms' }} className="float-in mx-auto mt-4 max-w-[38rem] text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">{site.summary}</p>
            <div style={{ animationDelay: '1050ms' }} className="float-in mt-9 flex flex-wrap justify-center gap-3">
              <a href="#work" className={BTN_SOLID}>See my work</a>
              <LinkedInButton tone="line" label="LinkedIn" />
            </div>
            <ul className="mx-auto mt-14 grid max-w-[46rem] grid-cols-3 divide-x divide-rule overflow-hidden rounded-[14px] border border-rule bg-sheet/70 backdrop-blur" aria-label="Highlights">
              {proof.map((p, i) => (
                <li key={p.figure} className={['clip-left', 'clip-up', 'clip-right'][i]} style={{ animationDelay: `${1250 + i * 180}ms` }}>
                  <a href={p.href} className="block h-full px-3 py-5 transition-colors hover:bg-tile/60 sm:px-5">
                    <span className="display block text-[26px] font-semibold tracking-[-0.02em] text-ink sm:text-[32px]">{p.figure}</span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-muted sm:text-[13.5px]">{p.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Page>
      </section>

      <Page>
        <section id="demo" aria-labelledby="demo-title" className="scroll-mt-20 pt-10 text-center sm:pt-14">
          <Reveal>
          <p className="text-[14px] font-medium text-ledger">Try my latest product</p>
          <h2 id="demo-title" className="display mx-auto mt-3 max-w-[40rem] text-[30px] font-semibold leading-tight tracking-[-0.02em] sm:text-[40px]">
            Global Pathways: route planning people can trust
          </h2>
          <p className="mx-auto mt-4 max-w-[38rem] text-[16px] leading-relaxed text-muted">
            Compare routes abroad by cost, career fit and family needs. Partners never influence the ranking. A working prototype with sample data.
          </p>
          <p className="mt-3 text-[15px]"><a className="link text-ink/85" href="#work-global-pathways-ai">Read the case study</a></p>
          </Reveal>
          <Reveal delay={100} className="clip-reveal relative mt-10 text-left">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] -bottom-10 top-16 rounded-[40px] bg-[radial-gradient(closest-side,rgba(239,106,78,.28),rgba(239,106,78,0))] blur-2xl" />
            <div className="relative"><GpDemo /></div>
          </Reveal>
        </section>
      </Page>
    </>
  );
}
