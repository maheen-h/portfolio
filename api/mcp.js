// MCP server (Streamable HTTP, stateless, no auth) that puts the practice
// learning-platform API in front of an AI agent such as Claude.
import { newHires, learningPlans, enroll, progressReport, searchKnowledge } from './_lib/sandbox.js';

const PROTOCOL = '2025-06-18';

const tools = [
  {
    name: 'list_new_hires',
    description: 'List employees from the HR system, optionally filtered by role and by how many days ago they started.',
    inputSchema: { type: 'object', properties: { role: { type: 'string', description: 'e.g. "Project Manager"' }, days: { type: 'number', description: 'Started within this many days, e.g. 30' } } },
  },
  {
    name: 'list_learning_plans',
    description: 'List learning plans in the learning platform, with their modules and default due period.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'enroll_users',
    description: 'Enroll employees in a learning plan. Returns the enrollments created and any that failed. Sandbox: nothing is stored.',
    inputSchema: { type: 'object', properties: { learning_plan_id: { type: 'string', description: 'e.g. "lp_pmp"' }, employee_ids: { type: 'array', items: { type: 'string' }, description: 'e.g. ["E1001","E1002"]' } }, required: ['learning_plan_id', 'employee_ids'] },
  },
  {
    name: 'get_progress_report',
    description: 'Progress report for a learning plan: who is completed, on track, stalled or overdue, their managers, and a recommendation.',
    inputSchema: { type: 'object', properties: { learning_plan_id: { type: 'string', description: 'e.g. "lp_pmp"' } } },
  },
  {
    name: 'search_knowledge',
    description: 'Search the company knowledge collection (certification policy, enrollment rules, admin FAQ). Use it to answer policy questions.',
    inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] },
  },
];

function callTool(name, args = {}) {
  switch (name) {
    case 'list_new_hires': return { employees: newHires(args) };
    case 'list_learning_plans': return { learning_plans: learningPlans() };
    case 'enroll_users': { const r = enroll(args); return r.error ? { error: r.error.errors } : r.ok.body; }
    case 'get_progress_report': return progressReport(args.learning_plan_id || 'lp_pmp') || { error: 'learning plan not found' };
    case 'search_knowledge': return { results: searchKnowledge(args.query) };
    default: return null;
  }
}

function reply(id, result) { return { jsonrpc: '2.0', id, result }; }
function fail(id, code, message) { return { jsonrpc: '2.0', id: id ?? null, error: { code, message } }; }

function handle(msg) {
  if (!msg || msg.jsonrpc !== '2.0' || !msg.method) return fail(msg?.id, -32600, 'Invalid request');
  const { id, method, params = {} } = msg;
  if (id === undefined) return null; // notification, e.g. notifications/initialized
  switch (method) {
    case 'initialize':
      return reply(id, {
        protocolVersion: params.protocolVersion || PROTOCOL,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'certification-rollout-sandbox', version: '1.0.0' },
        instructions: 'Practice learning-platform sandbox with fictional data. Use list_new_hires, enroll_users, get_progress_report and search_knowledge to run a new-hire certification rollout.',
      });
    case 'ping': return reply(id, {});
    case 'tools/list': return reply(id, { tools });
    case 'tools/call': {
      const out = callTool(params.name, params.arguments || {});
      if (out === null) return fail(id, -32602, `Unknown tool: ${params.name}`);
      const isError = Boolean(out && out.error);
      return reply(id, { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }], structuredContent: out, isError });
    }
    default: return fail(id, -32601, `Method not found: ${method}`);
  }
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Mcp-Session-Id, Mcp-Protocol-Version, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ error: 'This MCP endpoint accepts POST (JSON-RPC). Add https://maheenhassan.com/api/mcp to Claude as a custom connector.' }));
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  const msgs = Array.isArray(body) ? body : [body];
  const out = msgs.map(handle).filter(Boolean);
  if (out.length === 0) { res.statusCode = 202; return res.end(); }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(Array.isArray(body) ? out : out[0]));
}
