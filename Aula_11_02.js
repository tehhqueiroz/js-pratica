// Objeto base
const camila1 = {
  nome: 'Camila',
  idade: 29,
  profissao: 'Desenvolvedora'
};

// Clonagem com Spread
const camila2 = { ...camila1 };
camila2.idade = 30;

// Atualização com Spread
let camila3 = {
  ...camila2,
  profissao: 'Desenvolvedora Senior',
  possuiCNH: true
};

// Separação com Rest
const { nome, ...restante } = camila3;

console.log('Camila1:', camila1);
console.log('Camila2:', camila2);
console.log('Camila3:', camila3);
console.log('Nome separado:', nome);
console.log('Restante:', restante);