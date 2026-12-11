$(document).ready(() => {
  var nome = '';
  var conectado = false;

  var escapar = (texto) => $('<div>').text(texto).html();

  var mensagens = (nome, mensagem, cor, lado) => {
    var linha = '<div class="row" style="margin-' + lado + ': 10px;">';
    var balao = '<div class="col s10 ' + cor + ' lighten-4 z-depth-2" style="min-height: 30px;">' +
      escapar(nome) + ' diz:<br>' + escapar(mensagem) + '</div>';
    var icone = '<div class="col s2"><a class="btn-floating btn-small ' + cor + ' lighten-4"></a></div>';

    linha += (lado == 'right') ? icone + balao : balao + icone;
    linha += '</div>';
    $('#chat').append(linha);
    $('#chat').scrollTop($('#chat')[0].scrollHeight);
  };

  var protocolo = (location.protocol == 'https:') ? 'wss://' : 'ws://';
  var connection = new WebSocket(protocolo + location.host);

  connection.onerror = (error) => {
    console.log(error);
  };

  connection.onopen = () => {
    conectado = true;
  };

  connection.onclose = () => {
    conectado = false;
    mensagens('Servidor', 'Conexão encerrada. Atualize a página.', 'red', 'right');
  };

  connection.onmessage = (message) => {
    var dados = JSON.parse(message.data);
    if (dados.type == 'show-message') {
      mensagens(dados.sender, dados.message, dados.color, dados.side);
    }
  };

  var enviarMensagem = () => {
    var mensagem = $('#mensagem').val().trim();
    if (mensagem != '' && conectado) {
      if (nome == '') {
        connection.send(JSON.stringify({ type: 'set-name', message: mensagem }));
        nome = mensagem;
      } else {
        connection.send(JSON.stringify({ type: 'set-message', message: mensagem }));
      }
      $('#mensagem').val('');
    }
  };

  $('#enviar').click(enviarMensagem);
  $('#mensagem').keypress((e) => {
    if (e.which == 13) enviarMensagem();
  });
});
