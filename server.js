const http = require('http');
const fs = require('fs');
const url = require('url');
const mime = require('mime-types');
const iniciarChat = require('./websocket');

const porta = process.env.PORT || 3000;
const diretorio = __dirname + '/public';

const server = http.createServer((request, response) => {
  var q = url.parse(request.url, true);
  q.pathname = (q.pathname == '/') ? '/chat.html' : q.pathname;

  if (q.pathname.includes('..')) {
    response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    return response.end('Página inválida');
  }

  var arquivo = q.pathname.split('/');
  var tipoArquivo = mime.contentType(arquivo[arquivo.length - 1]) || 'application/octet-stream';

  fs.readFile(diretorio + q.pathname, (erro, conteudo) => {
    if (erro) {
      response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end('Página inválida');
    } else {
      response.writeHead(200, { 'Content-Type': tipoArquivo });
      response.end(conteudo);
    }
  });
});

iniciarChat(server);

server.listen(porta, () => {
  console.log('Servidor rodando em http://localhost:' + porta);
});
