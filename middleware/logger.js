// Simple request logger middleware — logs method, path, time, and body length
module.exports = function (req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const bodyLength = req.body ? JSON.stringify(req.body).length : 0;
    console.log(`[LOG] ${new Date().toISOString()} ${req.method} ${req.originalUrl} status=${res.statusCode} duration=${duration}ms bodyBytes=${bodyLength}`);
  });
  next();
};
