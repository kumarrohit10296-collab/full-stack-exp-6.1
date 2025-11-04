// Bearer token authentication middleware
// Checks Authorization header for "Bearer <token>".
// Valid token is read from process.env.BEARER_TOKEN (for demo).

module.exports = function (req, res, next) {
  const auth = req.headers['authorization'] || '';
  if (!auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or malformed Authorization header' });
  }
  const token = auth.slice('Bearer '.length).trim();
  const expected = process.env.BEARER_TOKEN || 'secret-token';
  if (!token || token !== expected) {
    return res.status(403).json({ error: 'Invalid bearer token' });
  }
  // Attach a user object (example) and continue
  req.user = { id: 'demo-user', role: 'developer' };
  next();
};
