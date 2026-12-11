const fs = require('fs');

const arquivo = __dirname + '/data/mensagens.json';
const limite = 200;

function carregar() {
  try {
    return JSON.parse(fs.readFileSync(arquivo, 'utf8'));
  } catch (erro) {
    return [];
  }
}

var mensagens = carregar();

function adicionar(mensagem) {
  mensagens.push(mensagem);
  if (mensagens.length > limite) mensagens.shift();
  fs.mkdirSync(__dirname + '/data', { recursive: true });
  fs.writeFileSync(arquivo, JSON.stringify(mensagens, null, 2));
}

function listar() {
  return mensagens;
}

module.exports = { adicionar, listar };
