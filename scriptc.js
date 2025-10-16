const fs = require('fs');

fs.readFile('./mensagem.txt', 'utf8', (erro, conteudo) => {
  if (erro) {
    console.error('Deu erro:', erro);
    return;
  }
  console.log('Conteúdo do arquivo:');
  console.log(conteudo);
});

fs.writeFile('./mensagem.txt', 'Olá, Stevan! Esse texto foi gerado pelo Node.js.', (erro) => {
  if (erro) {
    console.error('Erro ao escrever no arquivo:', erro);
    return;
  }
  console.log('Arquivo criado e texto salvo com sucesso!');
});