// minimal HS256 JWT helpers for the local test stack
const crypto = require('crypto');
const SECRET = 'local-test-secret-local-test-secret-123456';
const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const sign = (claims, ttl = 3600) => { const h = b64({ alg: 'HS256', typ: 'JWT' }), p = b64({ iat: Math.floor(Date.now() / 1e3), exp: Math.floor(Date.now() / 1e3) + ttl, ...claims }); return `${h}.${p}.${crypto.createHmac('sha256', SECRET).update(h + '.' + p).digest('base64url')}`; };
const verify = t => { const [h, p, s] = (t || '').split('.'); if (!s) return null; const ok = crypto.createHmac('sha256', SECRET).update(h + '.' + p).digest('base64url'); if (ok.length !== s.length || !crypto.timingSafeEqual(Buffer.from(ok), Buffer.from(s))) return null; const c = JSON.parse(Buffer.from(p, 'base64url')); return c.exp * 1e3 > Date.now() ? c : null; };
module.exports = { SECRET, sign, verify, ANON: sign({ role: 'anon' }, 864e3), SERVICE: sign({ role: 'service_role' }, 864e3) };
