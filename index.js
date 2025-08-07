// index.js
const cors_proxy = require('cors-anywhere');

const host = '0.0.0.0'; // necessário para funcionar na Render
const port = process.env.PORT || 8080;

cors_proxy.createServer({
  originWhitelist: [],             // Permitir todas as origens (CORS liberado)
  requireHeader: [],               // Não exige headers específicos
  removeHeaders: ['cookie', 'cookie2'], // Segurança básica
}).listen(port, host, () => {
  console.log(`🚀 Proxy CORS rodando em http://${host}:${port}`);
});
