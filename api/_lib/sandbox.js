// Practice sandbox: a mock HR system (HRIS), a mock learning platform (LMS)
// and an xAPI endpoint, for the "New-hire certification rollout" project.
// Fictional data. Stateless: writes are validated and echoed back, not stored.

export const CLIENT_ID = 'demo-client';
export const CLIENT_SECRET = 'demo-secret';
export const TOKEN = 'sandbox-token-7f3a91';

const DAY = 86400000;
const iso = (d) => new Date(d).toISOString().slice(0, 10);
const daysAgo = (n) => iso(Date.now() - n * DAY);
const daysAhead = (n) => iso(Date.now() + n * DAY);

// HRIS: employees. Start dates are relative to today so the data never goes stale.
export function employees() {
  return [
    { employee_id: 'E1001', first_name: 'Priya', last_name: 'Shah', email: 'priya.shah@brightline.example', role: 'Project Manager', department: 'Operations', manager_email: 'dana.lee@brightline.example', start_date: daysAgo(3), location: 'Toronto' },
    { employee_id: 'E1002', first_name: 'Marcus', last_name: 'Bell', email: 'marcus.bell@brightline.example', role: 'Project Manager', department: 'Engineering', manager_email: 'omar.haddad@brightline.example', start_date: daysAgo(8), location: 'Chicago' },
    { employee_id: 'E1003', first_name: 'Sofia', last_name: 'Alvarez', email: 'sofia.alvarez@brightline.example', role: 'Project Manager', department: 'Sales Ops', manager_email: 'dana.lee@brightline.example', start_date: daysAgo(15), location: 'Mexico City' },
    { employee_id: 'E1004', first_name: 'Kenji', last_name: 'Watanabe', email: 'kenji.watanabe@brightline.example', role: 'Project Manager', department: 'IT', manager_email: 'omar.haddad@brightline.example', start_date: daysAgo(22), location: 'Singapore' },
    { employee_id: 'E1005', first_name: 'Amara', last_name: 'Okafor', email: 'amara.okafor@brightline.example', role: 'Software Engineer', department: 'Engineering', manager_email: 'omar.haddad@brightline.example', start_date: daysAgo(5), location: 'Toronto' },
    { employee_id: 'E1006', first_name: 'Liam', last_name: 'Murphy', email: 'liam.murphy@brightline.example', role: 'Project Manager', department: 'Finance', manager_email: 'grace.kim@brightline.example', start_date: daysAgo(48), location: 'Dublin' },
    { employee_id: 'E1007', first_name: 'Hana', last_name: 'Novak', email: 'hana.novak@brightline.example', role: 'Sales Representative', department: 'Sales', manager_email: 'grace.kim@brightline.example', start_date: daysAgo(10), location: 'Prague' },
    { employee_id: 'E1008', first_name: 'Ravi', last_name: 'Menon', email: 'ravi.menon@brightline.example', role: 'Project Manager', department: 'Operations', manager_email: 'dana.lee@brightline.example', start_date: daysAgo(61), location: 'Toronto' },
  ];
}

export function learningPlans() {
  return [
    {
      learning_plan_id: 'lp_pmp',
      name: 'PMP Certification Path',
      description: 'Five-module path that prepares new project managers for the PMP exam.',
      modules: [
        { module_id: 'm1', name: 'Eligibility and exam overview' },
        { module_id: 'm2', name: 'People domain' },
        { module_id: 'm3', name: 'Process domain' },
        { module_id: 'm4', name: 'Business environment domain' },
        { module_id: 'm5', name: 'Practice exam' },
      ],
      default_due_days: 60,
    },
    { learning_plan_id: 'lp_onboarding', name: 'Company Onboarding', description: 'Policies, tools and culture for every new hire.', modules: [{ module_id: 'o1', name: 'Welcome' }, { module_id: 'o2', name: 'Security basics' }], default_due_days: 14 },
  ];
}

// Earlier cohort already enrolled in the PMP path, used by the progress report.
function cohort() {
  return [
    { employee_id: 'E1006', name: 'Liam Murphy', manager_email: 'grace.kim@brightline.example', enrolled_on: daysAgo(47), due_date: daysAhead(13), modules_completed: 2, last_activity: daysAgo(19) },
    { employee_id: 'E1008', name: 'Ravi Menon', manager_email: 'dana.lee@brightline.example', enrolled_on: daysAgo(60), due_date: daysAgo(0 - 0), modules_completed: 5, last_activity: daysAgo(2) },
    { employee_id: 'E0991', name: 'Chen Wei', manager_email: 'omar.haddad@brightline.example', enrolled_on: daysAgo(75), due_date: daysAgo(15), modules_completed: 3, last_activity: daysAgo(30) },
    { employee_id: 'E0987', name: 'Fatima Zahra', manager_email: 'dana.lee@brightline.example', enrolled_on: daysAgo(40), due_date: daysAhead(20), modules_completed: 3, last_activity: daysAgo(4) },
    { employee_id: 'E0975', name: 'Noah Brooks', manager_email: 'grace.kim@brightline.example', enrolled_on: daysAgo(35), due_date: daysAhead(25), modules_completed: 2, last_activity: daysAgo(16) },
    { employee_id: 'E0970', name: 'Elena Rossi', manager_email: 'omar.haddad@brightline.example', enrolled_on: daysAgo(30), due_date: daysAhead(30), modules_completed: 1, last_activity: daysAgo(6) },
  ];
}

export const STALLED_AFTER_DAYS = 14;

export function progressReport(learning_plan_id = 'lp_pmp') {
  const plan = learningPlans().find((p) => p.learning_plan_id === learning_plan_id);
  if (!plan) return null;
  const total = plan.modules.length;
  const today = iso(Date.now());
  const rows = cohort().map((c) => {
    const pct = Math.round((c.modules_completed / total) * 100);
    const idle = Math.round((Date.now() - new Date(c.last_activity).getTime()) / DAY);
    let status = 'on_track';
    if (c.modules_completed >= total) status = 'completed';
    else if (c.due_date < today) status = 'overdue';
    else if (idle >= STALLED_AFTER_DAYS) status = 'stalled';
    const next = plan.modules[c.modules_completed];
    return { ...c, progress_percent: pct, days_since_activity: idle, status, next_module: next ? next.name : null };
  });
  const count = (s) => rows.filter((r) => r.status === s).length;
  const needsAttention = rows.filter((r) => r.status === 'stalled' || r.status === 'overdue');
  const stuck = {};
  needsAttention.forEach((r) => { if (r.next_module) stuck[r.next_module] = (stuck[r.next_module] || 0) + 1; });
  const hardest = Object.entries(stuck).sort((a, b) => b[1] - a[1])[0];
  return {
    learning_plan_id,
    learning_plan_name: plan.name,
    generated_on: today,
    rules: { stalled: `no activity for ${STALLED_AFTER_DAYS}+ days`, overdue: 'past due date and not completed' },
    summary: { enrolled: rows.length, completed: count('completed'), on_track: count('on_track'), stalled: count('stalled'), overdue: count('overdue') },
    needs_attention: needsAttention.map((r) => ({ employee_id: r.employee_id, name: r.name, status: r.status, days_since_activity: r.days_since_activity, manager_email: r.manager_email, next_module: r.next_module })),
    recommendation: hardest
      ? `${needsAttention.length} of ${rows.length} learners need attention. Most are stuck before "${hardest[0]}": send their managers a nudge and add a short live review session for that module.`
      : 'Everyone is on track.',
    learners: rows,
  };
}

// Knowledge collection used by the AI agent (search_knowledge tool).
export const knowledge = [
  { id: 'kb1', title: 'PMP Certification Path policy', text: 'All new project managers are enrolled in the PMP Certification Path within their first 30 days. The path is due 60 days after the start date. The company pays the PMP exam fee once the practice exam (module 5) is passed with 70% or more.' },
  { id: 'kb2', title: 'Who gets enrolled automatically', text: 'The HR sync enrolls employees whose role is Project Manager and whose start date is in the last 30 days. Other roles are enrolled manually by an admin on request.' },
  { id: 'kb3', title: 'Stalled and overdue learners', text: 'A learner is stalled after 14 days with no activity, and overdue when the due date passes before completion. The weekly progress report lists both and their managers, so managers can follow up.' },
  { id: 'kb4', title: 'Admin FAQ: fixing a failed enrollment', text: 'If an enrollment fails, check that the employee exists in the HR system, that their email matches, and that the learning plan ID is correct (lp_pmp for the PMP path). Then re-run the enrollment for that employee only.' },
  { id: 'kb5', title: 'xAPI completion records', text: 'Each module completion is sent as an xAPI statement: actor (the learner email), verb (completed) and object (the module). The learning record store keeps these so progress can be reported across systems.' },
];

export function searchKnowledge(q = '') {
  const words = String(q).toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  const scored = knowledge.map((k) => {
    const hay = (k.title + ' ' + k.text).toLowerCase();
    return { ...k, score: words.reduce((s, w) => s + (hay.includes(w) ? 1 : 0), 0) };
  }).filter((k) => k.score > 0).sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map(({ score, ...k }) => k);
}

export function newHires({ role, started_after, days } = {}) {
  let list = employees();
  if (role) list = list.filter((e) => e.role.toLowerCase() === String(role).toLowerCase());
  const after = started_after || (days ? daysAgo(Number(days)) : null);
  if (after) list = list.filter((e) => e.start_date >= after);
  return list;
}

export function enroll({ learning_plan_id, employee_ids, due_date } = {}) {
  const errors = [];
  const plan = learningPlans().find((p) => p.learning_plan_id === learning_plan_id);
  if (!learning_plan_id) errors.push('learning_plan_id is required');
  else if (!plan) errors.push(`learning plan "${learning_plan_id}" does not exist`);
  if (!Array.isArray(employee_ids) || employee_ids.length === 0) errors.push('employee_ids must be a non-empty list, e.g. ["E1001"]');
  if (errors.length) return { error: { status: 400, errors } };
  const all = employees();
  const enrollments = [];
  const failed = [];
  employee_ids.forEach((id, i) => {
    const emp = all.find((e) => e.employee_id === id);
    if (!emp) { failed.push({ employee_id: id, reason: 'not found in HR system' }); return; }
    enrollments.push({
      enrollment_id: `enr_${id}_${learning_plan_id}`,
      employee_id: id,
      name: `${emp.first_name} ${emp.last_name}`,
      email: emp.email,
      learning_plan_id,
      status: 'enrolled',
      due_date: due_date || iso(new Date(emp.start_date).getTime() + plan.default_due_days * DAY),
      manager_email: emp.manager_email,
    });
  });
  return { ok: { status: 201, body: { created: enrollments.length, enrollments, failed, note: 'Sandbox: validated and returned, not stored.' } } };
}

export function xapiStatement(s) {
  const errors = [];
  if (!s || typeof s !== 'object') errors.push('body must be an xAPI statement (JSON object)');
  else {
    if (!s.actor || !(s.actor.mbox || s.actor.account)) errors.push('actor.mbox is required, e.g. "mailto:priya.shah@brightline.example"');
    if (!s.verb || !s.verb.id) errors.push('verb.id is required, e.g. "http://adlnet.gov/expapi/verbs/completed"');
    if (!s.object || !s.object.id) errors.push('object.id is required, e.g. "https://lms.brightline.example/plans/lp_pmp/modules/m1"');
  }
  if (errors.length) return { error: { status: 400, errors } };
  const id = `stmt_${Math.random().toString(36).slice(2, 10)}`;
  return { ok: { status: 200, body: [id] } };
}
