// Practice REST API for the "New-hire certification rollout" project.
// Routes arrive as /api/sandbox/<path> (rewritten in vercel.json to ?path=<path>).
import { CLIENT_ID, CLIENT_SECRET, TOKEN, newHires, learningPlans, enroll, xapiStatement, progressReport } from './_lib/sandbox.js';

const BASE = 'https://maheenhassan.com/api/sandbox';

const docs = {
  name: 'New-hire certification rollout: practice API',
  about: 'Fictional data. A mock HR system, learning platform and xAPI endpoint for practising integrations. Writes are validated and echoed back, not stored.',
  base_url: BASE,
  auth: { step: 'POST /oauth/token with client_id and client_secret, then send the header Authorization: Bearer <access_token> on every other request.', client_id: CLIENT_ID, client_secret: CLIENT_SECRET },
  endpoints: [
    { method: 'POST', path: '/oauth/token', body: { grant_type: 'client_credentials', client_id: CLIENT_ID, client_secret: CLIENT_SECRET }, returns: 'access_token' },
    { method: 'GET', path: '/hris/employees', query: { role: 'Project Manager', days: 30 }, returns: 'employees, optionally filtered by role and how recently they started' },
    { method: 'GET', path: '/lms/learning-plans', returns: 'learning plans and their modules' },
    { method: 'POST', path: '/lms/enrollments', body: { learning_plan_id: 'lp_pmp', employee_ids: ['E1001'] }, returns: '201 with the enrollments created and any that failed' },
    { method: 'POST', path: '/xapi/statements', body: { actor: { mbox: 'mailto:priya.shah@brightline.example', name: 'Priya Shah' }, verb: { id: 'http://adlnet.gov/expapi/verbs/completed', display: { 'en-US': 'completed' } }, object: { id: 'https://lms.brightline.example/plans/lp_pmp/modules/m1', definition: { name: { 'en-US': 'Eligibility and exam overview' } } } }, returns: 'list with the new statement ID' },
    { method: 'GET', path: '/lms/reports/progress', query: { learning_plan_id: 'lp_pmp' }, returns: 'progress, who is stalled or overdue, and a recommendation' },
  ],
  mcp: 'https://maheenhassan.com/api/mcp (connect it to Claude as a custom connector)',
};

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body, null, 2));
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }

  const url = new URL(req.url, 'http://local');
  const path = '/' + String(req.query?.path ?? url.searchParams.get('path') ?? '').replace(/^\/+|\/+$/g, '');
  const q = Object.fromEntries(url.searchParams);
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { return send(res, 400, { error: 'Body is not valid JSON. In Postman: Body → raw → JSON.' }); } }

  if (path === '/' && req.method === 'GET') return send(res, 200, docs);

  if (path === '/oauth/token') {
    if (req.method !== 'POST') return send(res, 405, { error: 'Use POST for /oauth/token' });
    const b = body && typeof body === 'object' ? body : {};
    const id = String(b.client_id ?? '').trim();
    const secret = String(b.client_secret ?? '').trim();
    if (id !== CLIENT_ID || secret !== CLIENT_SECRET) {
      const ct = req.headers['content-type'] || '(none)';
      return send(res, 401, {
        error: 'invalid_client',
        hint: `Use client_id "${CLIENT_ID}" and client_secret "${CLIENT_SECRET}" in the Body (raw → JSON).`,
        what_the_api_received: {
          content_type: ct,
          body_fields: Object.keys(b),
          client_id: b.client_id ?? '(missing)',
          client_secret: b.client_secret === undefined ? '(missing)' : '(sent, but does not match)',
        },
        likely_fix: !body ? 'No body arrived. Open the Body tab, choose raw, then JSON, and paste the three lines.'
          : ct.includes('json') ? 'Check the spelling of the values and that the quote marks are straight (") not curly (“ ”).'
          : 'The body was not sent as JSON. In the Body tab choose raw, then change Text to JSON.',
      });
    }
    return send(res, 200, { access_token: TOKEN, token_type: 'Bearer', expires_in: 3600 });
  }

  const auth = req.headers.authorization || '';
  if (auth !== `Bearer ${TOKEN}`) {
    return send(res, 401, { error: 'unauthorized', hint: 'Get a token from POST /oauth/token, then add the header Authorization: Bearer <access_token>.' });
  }

  if (path === '/hris/employees' && req.method === 'GET') {
    const list = newHires(q);
    return send(res, 200, { count: list.length, employees: list });
  }
  if (path === '/lms/learning-plans' && req.method === 'GET') {
    return send(res, 200, { learning_plans: learningPlans() });
  }
  if (path === '/lms/enrollments' && req.method === 'POST') {
    const r = enroll(body || {});
    return r.error ? send(res, 400, { error: 'validation_failed', details: r.error.errors }) : send(res, r.ok.status, r.ok.body);
  }
  if (path === '/xapi/statements' && req.method === 'POST') {
    const r = xapiStatement(body);
    return r.error ? send(res, 400, { error: 'invalid_statement', details: r.error.errors }) : send(res, r.ok.status, r.ok.body);
  }
  if (path === '/lms/reports/progress' && req.method === 'GET') {
    const r = progressReport(q.learning_plan_id || 'lp_pmp');
    return r ? send(res, 200, r) : send(res, 404, { error: `learning plan "${q.learning_plan_id}" not found` });
  }
  return send(res, 404, { error: `No endpoint for ${req.method} ${path}`, see: `${BASE}/` });
}
