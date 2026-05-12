const store = {};

function rateLimiter(limit = 10, windowMs = 60000) {
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    if (!store[ip]) store[ip] = [];

    // remove timestamps fora da janela
    store[ip] = store[ip].filter(t => now - t < windowMs);

    if (store[ip].length >= limit) {
      // renderiza com handlebars se quiser uma página de erro
      return res.status(429).send('Muitas requisições. Tente novamente em instantes.');
    }

    store[ip].push(now);
    next();
  };
}

module.exports = rateLimiter;