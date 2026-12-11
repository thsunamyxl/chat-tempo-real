const WebSocket = require('ws');
const storage = require('./storage');

const cores = ['green', 'yellow', 'blue', 'purple', 'pink', 'lime', 'amber', 'orange'];

function iniciarChat(server) {
  const wsServer = new WebSocket.Server({ server: server });
  var users = [];

  function enviar(ws, mensagem, remetente, cor, lado) {
    ws.send(JSON.stringify({
      type: 'show-message',
      message: mensagem,
      sender: remetente,
      color: cor,
      side: lado
    }));
  }

  wsServer.on('connection', (ws) => {
    var user = { nome: '', cor: cores[Math.floor(Math.random() * cores.length)] };
    users.push(ws);

    enviar(ws, 'Envie seu nome!', 'Servidor', 'red', 'right');

    ws.on('message', (message) => {
      var json;
      try {
        json = JSON.parse(message);
      } catch (erro) {
        return;
      }

      var texto = String(json.message || '').trim();
      if (texto == '') return;

      if (json.type == 'set-name' && user.nome == '') {
        user.nome = texto.slice(0, 20);

        storage.listar().forEach((m) => {
          enviar(ws, m.message, m.sender, m.color, m.sender == user.nome ? 'left' : 'right');
        });

        enviar(ws, 'Seja bem-vindo ' + user.nome + '!', 'Servidor', user.cor, 'right');
        users.forEach((each) => {
          if (each != ws) {
            enviar(each, user.nome + ' entrou no chat!', 'Servidor', user.cor, 'right');
          }
        });
      } else if (json.type == 'set-message' && user.nome != '') {
        texto = texto.slice(0, 500);
        storage.adicionar({ sender: user.nome, message: texto, color: user.cor, data: new Date().toISOString() });

        users.forEach((each) => {
          var side = (each != ws) ? 'right' : 'left';
          enviar(each, texto, user.nome, user.cor, side);
        });
      }
    });

    ws.on('error', (erro) => {
      console.log(erro.message);
    });

    ws.on('close', () => {
      users = users.filter((each) => each != ws);
    });
  });
}

module.exports = iniciarChat;
