const pessoa = {
  nome: 'Nathália',
  idade: 17,
  profissao: 'Estudante'
};

// Destructuring básico
const { nome, idade } = pessoa;
console.log(nome);
console.log(idade);

// Função com destructuring
function saudacao({ nome, idade }) {
  console.log('Olá,', nome);
  if (idade >= 18) {
    console.log('Maior de idade');
  } else {
    console.log('Menor de idade');
  }
}

saudacao(pessoa);

// Destructuring em arrays
const frutas = ['Uva', 'Banana', 'Maçã', 'Goiaba'];
const [primeira, segunda, ...restante] = frutas;

console.log(primeira);
console.log(segunda);
console.log(restante);