## Chat em tempo real

Projeto da disciplina de Desenvolvimento Voltado à Web III. O professor pediu um chat em tempo real feito com Node.js e WebSocket, onde várias pessoas conversam ao mesmo tempo e as mensagens ficam guardadas em um arquivo JSON.

## Instalação

Primeiramente, precisa ter o Node.js instalado. Após a instalação, abra o terminal (prompt de comando) na pasta do projeto e rode o comando abaixo para instalar as dependências:

```
npm install
```

## Inicialização

Depois, para iniciar o servidor, rode o comando abaixo:

```
npm start
```

## Acesso do chat

Com o servidor rodando, abra no navegador:

```
http://localhost:3000
```

Na primeira mensagem, digite seu nome e depois, pode começar a conversar. Se quiser testar com outra pessoa, abra a página em outra aba.

As mensagens ficam salvas na pasta "data" no arquivo "mensagens.json". O arquivo é criado sozinho quando a primeira mensagem é enviada. Caso outra pessoa entre no chat, o histórico das mesangens também aparecem logo após o usuário enviar o nome.

## Arquivos

- "server.js": servidor HTTP, que entrega os arquivos da pasta `public`
- "websocket.js": cuida das conexões WebSocket e do envio das mensagens
- "storage.js": salva e lê as mensagens no arquivo JSON
- "public/": a página do chat (HTML, CSS e JavaScript)
