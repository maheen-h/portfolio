import type { ReactNode } from 'react';
import { Page } from '../components/Layout';

const API = 'https://maheenhassan.com/api/sandbox';
const MCP = 'https://maheenhassan.com/api/mcp';
export const POSTMAN_URL = '';

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-16 border-t border-rule pt-10">
      <h2 id={id} className="display text-[26px] font-semibold sm:text-[30px]">{title}</h2>
      {intro && <p className="mt-2 max-w-[46rem] text-[16px] leading-relaxed text-ink/75">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

const flow = [
  { name: 'HR system', note: 'Who joined, in which role, on what date' },
  { name: 'Integration', note: 'Filter, map fields on employee ID, enroll' },
  { name: 'Learning platform', note: 'PMP path, due dates, enrollments' },
  { name: 'xAPI record store', note: '“Priya completed Module 1”' },
  { name: 'Progress report', note: 'Stalled, overdue, recommendation' },
  { name: 'AI agent (MCP)', note: 'Runs the flow and answers policy questions' },
];

const design = [
  ['Who is enrolled', 'Project Managers who started in the last 30 days'],
  ['Matching across systems', 'Employee ID, not name, so the right person is enrolled'],
  ['Fields copied from HR', 'Employee ID, name, email, department, manager email, start date'],
  ['Learning plan', 'PMP Certification Path, five modules'],
  ['Due date', '60 days after each person’s start date'],
  ['Stalled', 'No activity for 14 days or more'],
  ['Overdue', 'Past the due date and not completed'],
  ['Follow-up', 'Stalled and overdue learners are listed with their manager, so managers can follow up'],
];

const steps = [
  { m: 'POST', p: '/oauth/token', what: 'Sign in with a client ID and secret and receive an access token.', proves: 'OAuth-style authentication; the token is sent as a Bearer header on every later call.' },
  { m: 'GET', p: '/hris/employees?role=Project Manager&days=30', what: 'Pull new project managers from the HR system.', proves: 'Query parameters filter 8 employees down to the 4 who match the rule.' },
  { m: 'POST', p: '/lms/enrollments', what: 'Enroll those four in the PMP path.', proves: 'Field mapping on employee ID; due dates calculated per person; 201 Created.' },
  { m: 'POST', p: '/xapi/statements', what: 'Record that a learner completed a module.', proves: 'The xAPI actor, verb, object format used to move learning records between systems.' },
  { m: 'GET', p: '/lms/reports/progress', what: 'Read progress for the earlier cohort.', proves: 'Usage data turned into who needs attention and why.' },
];

const failures = [
  ['401 Unauthorized', 'Wrong or missing credentials, or no token. The API says what it received, so the request can be fixed.'],
  ['405 Method Not Allowed', 'Right address, wrong method: sign-in only accepts POST.'],
  ['Partial failure', 'A batch with one unknown employee enrolls everyone valid and lists the one that failed, with the reason.'],
  ['Re-running a sync', 'Sending the same people again returns the same enrollment IDs, not duplicates.'],
];

const insights = [
  { title: 'The problem is one module', text: 'Both stalled learners stopped just before “Process domain”. Add a short live review session, or split the module.' },
  { title: 'The follow-up is one manager', text: 'Both stalled learners report to the same manager. One conversation covers both; automatic manager reminders at 14 days would catch this earlier.' },
  { title: 'Overdue needs a plan, not a reminder', text: 'The overdue learner is 60% done and inactive for 30 days. The manager agrees a new date with them.' },
];

const tools = [
  ['list_new_hires', 'Employees from the HR system, by role and start date'],
  ['list_learning_plans', 'Learning plans and their modules'],
  ['enroll_users', 'Enroll employees in a plan, with failures reported'],
  ['get_progress_report', 'Who is on track, stalled or overdue, and a recommendation'],
  ['search_knowledge', 'A small knowledge collection: certification policy, enrollment rules, admin FAQ'],
];

const shots = [
  { src: 'images/agent-enrolled.webp', alt: 'Claude’s reply listing the sandbox tools and a table of four new project managers enrolled, with start dates, due dates and managers.', caption: 'Tools used, and the four new hires enrolled with due dates.' },
  { src: 'images/agent-behind.webp', alt: 'Claude’s reply naming three learners who are behind, with reasons, three recommended actions and the exam-fee policy.', caption: 'Who is behind, what to do, and the policy answer.' },
  { src: 'images/agent-email.webp', alt: 'A draft email to the manager about two stalled learners, with Copy and Send buttons.', caption: 'A follow-up drafted for a person to review, not sent.' },
];

const runbook = [
  ['Run the sync', 'Get a token, pull Project Managers who started in the last 30 days, enroll them in lp_pmp.'],
  ['Check it worked', 'Every person is in “enrollments”; “failed” is empty. If not, fix each failed ID and re-run for that person only.'],
  ['A 401', 'The token is missing or expired. Request a new one and send it as Authorization: Bearer.'],
  ['An enrollment fails', 'Check the employee exists in the HR system, the email matches, and the plan ID is lp_pmp.'],
  ['Weekly', 'Run the progress report. Send managers the “needs attention” list and act on the recommendation.'],
  ['Escalate', 'If a request matches the documentation and still fails, send engineering the exact request and response.'],
];

function Table({ rows, head }: { rows: string[][]; head: [string, string] }) {
  return (
    <div className="overflow-x-auto rounded-[10px] border border-rule">
      <table className="w-full min-w-[34rem] text-left text-[15px]">
        <thead className="bg-tile text-[13.5px] text-muted">
          <tr><th scope="col" className="px-4 py-3 font-medium">{head[0]}</th><th scope="col" className="px-4 py-3 font-medium">{head[1]}</th></tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-rule align-top"><th scope="row" className="w-[32%] px-4 py-3 font-medium text-ink">{a}</th><td className="px-4 py-3 text-ink/80">{b}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function IntegrationLab() {
  return (
    <Page>
      <header className="pb-6 pt-14 sm:pt-20">
        <p><a className="text-[14px] text-muted hover:text-ink" href="#lab">Product Lab</a></p>
        <p className="mt-4 inline-block rounded-full bg-ledger px-3 py-1 text-[13px] font-medium text-night">Practice build</p>
        <h1 tabIndex={-1} className="display mt-4 max-w-[22ch] text-[2.4rem] font-semibold leading-[1.05] tracking-tight outline-none sm:text-[3.25rem]">Rolling out a certification path for new hires</h1>
        <p className="mt-5 max-w-[46rem] text-[18px] leading-relaxed text-ink/85">
          An HR-to-learning-platform integration I scoped, tested end to end in Postman and connected to an AI agent through MCP. New project managers are found in the HR system, enrolled in a PMP certification path, tracked with xAPI, and followed up when they stall.
        </p>
        <p className="mt-4 max-w-[46rem] text-[14.5px] leading-relaxed text-muted">
          A fictional company and fictional data, built to show the method, not client work. I designed the flow and rules, ran and tested every call, and set up the agent; the practice API and MCP server code were written with Claude. The API checks every request but does not store anything.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={API} className="inline-flex min-h-11 items-center rounded-full bg-ledger px-5 text-[15px] font-medium text-night hover:brightness-110">Open the API documentation</a>
          {POSTMAN_URL && <a href={POSTMAN_URL} className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-5 text-[15px] font-medium hover:border-ink/60">Open the Postman collection</a>}
        </div>
      </header>

      <Section id="scope-h" title="The brief" intro="A company hires project managers across Toronto, Chicago, Mexico City and Singapore. Enrollment in PMP training was manual, late and untracked.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[10px] border border-rule bg-sheet p-5"><h3 className="text-[15px] font-semibold">Goal</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/80">Every new project manager is enrolled within 30 days, without anyone copying spreadsheets.</p></div>
          <div className="rounded-[10px] border border-rule bg-sheet p-5"><h3 className="text-[15px] font-semibold">Success looks like</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/80">Enrollment on time, completion within 60 days, and managers told early when someone stalls.</p></div>
          <div className="rounded-[10px] border border-rule bg-sheet p-5"><h3 className="text-[15px] font-semibold">Out of scope</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/80">Other roles, course content, and writing completions back to the HR system.</p></div>
        </div>
      </Section>

      <Section id="flow-h" title="How the data moves">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6" aria-label="Data flow, in order">
          {flow.map((f, i) => (
            <li key={f.name} className="relative rounded-[10px] border border-rule bg-sheet p-4">
              <p className="text-[12.5px] text-ledger">Step {i + 1}</p>
              <p className="mt-1 text-[15px] font-semibold leading-snug">{f.name}</p>
              <p className="mt-1.5 text-[13.5px] leading-snug text-ink/70">{f.note}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="design-h" title="Integration design" intro="The rules I set before any call was made.">
        <Table head={['Decision', 'Rule']} rows={design} />
      </Section>

      <Section id="postman-h" title="Tested in Postman" intro="Five requests run the whole flow. Each was run by hand, then saved in order as a shareable collection.">
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={s.p} className="grid gap-2 rounded-[10px] border border-rule bg-sheet p-5 md:grid-cols-[2.2rem_1fr_1fr] md:gap-5">
              <span className="text-[15px] text-muted">{i + 1}.</span>
              <div className="min-w-0">
                <p className="break-words font-mono text-[13.5px]"><span className="mr-2 rounded bg-tile px-1.5 py-0.5 font-semibold text-ledger">{s.m}</span>{s.p}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{s.what}</p>
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink/70">{s.proves}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-10 text-[17px] font-semibold">Failure cases I tested</h3>
        <div className="mt-4"><Table head={['Case', 'What happens']} rows={failures} /></div>
      </Section>

      <Section id="data-h" title="From usage data to a recommendation" intro="The progress report for the earlier cohort: 6 enrolled, 1 completed, 2 on track, 2 stalled, 1 overdue. Read closely, it points to three changes.">
        <ul className="grid gap-4 md:grid-cols-3">
          {insights.map((x) => (
            <li key={x.title} className="rounded-[10px] border border-rule bg-sheet p-5"><h3 className="text-[15px] font-semibold">{x.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/80">{x.text}</p></li>
          ))}
        </ul>
      </Section>

      <Section id="agent-h" title="The AI agent" intro="The same API, put in front of Claude through an MCP server and added as a connector. One request in plain English, and the agent chooses the calls.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-[15px] font-semibold">Tools the agent can use</h3>
            <ul className="mt-3 space-y-2.5">
              {tools.map(([n, d]) => (
                <li key={n} className="text-[15px] leading-relaxed"><span className="font-mono text-[13.5px] text-ledger">{n}</span><span className="text-ink/80"> — {d}</span></li>
              ))}
            </ul>
          </div>
          <div className="rounded-[10px] border border-rule bg-sheet p-5">
            <h3 className="text-[15px] font-semibold">What I asked</h3>
            <p className="mt-2 text-[15px] italic leading-relaxed text-ink/85">“Find Project Managers who started in the last 30 days, enroll them in the PMP Certification Path, then check the progress report and tell me who’s falling behind and what I should do. Also, when does the company pay for the PMP exam?”</p>
            <h3 className="mt-5 text-[15px] font-semibold">What it did</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">Called four tools in order, enrolled the four new hires with the right due dates, found the same module and manager patterns, answered the policy question from the knowledge collection, then drafted an email to the manager for a person to review before sending.</p>
          </div>
        </div>
        <h3 className="mt-10 text-[17px] font-semibold">The agent’s answer, in Claude</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {shots.map((s) => (
            <li key={s.src}>
              <a href={s.src} className="block overflow-hidden rounded-[10px] border border-rule bg-white transition-colors hover:border-ledger/60">
                <img src={s.src} alt={s.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
              </a>
              <p className="mt-2 text-[14px] leading-snug text-ink/75">{s.caption}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[10px] border border-rule p-5"><h3 className="text-[15px] font-semibold">Automation or agent</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/80">The nightly HR sync is predictable, so fixed automation fits it best. The agent is for judgement: spotting patterns, recommending actions and drafting follow-ups.</p></div>
          <div className="rounded-[10px] border border-rule p-5"><h3 className="text-[15px] font-semibold">In production</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/80">This sandbox is open because its data is fictional. A real connector would sit behind OAuth with permissions per user, and a person would approve anything customer-facing.</p></div>
        </div>
      </Section>

      <Section id="runbook-h" title="Admin runbook" intro="So the customer’s admin can run it after launch.">
        <Table head={['Situation', 'What to do']} rows={runbook} />
      </Section>

      <Section id="try-h" title="Try it">
        <ul className="space-y-3 text-[15px] leading-relaxed">
          <li><span className="font-medium">API documentation:</span> <a className="link break-all" href={API}>{API}</a>. Sign in with client ID <code className="font-mono text-[13.5px]">demo-client</code> and secret <code className="font-mono text-[13.5px]">demo-secret</code>.</li>
          <li><span className="font-medium">MCP server:</span> <code className="break-all font-mono text-[13.5px]">{MCP}</code>. Add it to Claude as a custom connector.</li>
          {POSTMAN_URL && <li><span className="font-medium">Postman collection:</span> <a className="link" href={POSTMAN_URL}>open in Postman</a>.</li>}
        </ul>
      </Section>
    </Page>
  );
}
