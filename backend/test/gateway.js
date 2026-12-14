// Local stand-in for the Supabase API gateway (tests only): /rest/v1 -> PostgREST, /auth/v1/user -> token check.
const http = require('http'); const { verify } = require('./jwt');
http.createServer((req, res) => {
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (req.url.startsWith('/auth/v1/logout')) { res.writeHead(204, cors); return res.end(); }
  if (req.url.startsWith('/auth/v1/user')) {
    const c = verify((req.headers.authorization || '').replace(/^Bearer /, ''));
    if (!c || !c.sub) { res.writeHead(401, { 'content-type': 'application/json', ...cors }); return res.end('{"msg":"invalid token"}'); }
    res.writeHead(200, { 'content-type': 'application/json', ...cors }); return res.end(JSON.stringify({ id: c.sub, email: c.email, role: c.role, user_metadata: { full_name: c.name || c.email } }));
  }
  if (!req.url.startsWith('/rest/v1/')) { res.writeHead(404, cors); return res.end(); }
  const headers = { ...req.headers }; delete headers.host;
  if (!headers.authorization && headers.apikey) headers.authorization = 'Bearer ' + headers.apikey;
  const up = http.request({ host: '127.0.0.1', port: 3000, path: req.url.slice(8), method: req.method, headers }, r => { res.writeHead(r.statusCode, { ...r.headers, ...cors }); r.pipe(res); });
  up.on('error', e => { res.writeHead(502, cors); res.end(String(e)); });
  req.pipe(up);
}).listen(54321, () => console.log('gateway on 54321'));
