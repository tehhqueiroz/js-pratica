// Arrays base
const frutas = ['Maçã', 'Banana', 'Goiaba'];
const maisFrutas = ['Uva', 'Morango', 'Kiwi'];

// Clonagem com spread
const clone = [...frutas];
frutas.push('Pitanga'); // adiciona nova fruta

console.log('Frutas:', frutas);
console.log('Mais frutas:', maisFrutas);
console.log('Clone:', clone);

// Unindo arrays
const todasAsFrutas = [...frutas, ...maisFrutas];
console.log('Todas as frutas:', todasAsFrutas);

// Extraindo elementos com rest
const [primeira, segunda, ...restante] = todasAsFrutas;

console.log('Primeira fruta:', primeira);
console.log('Segunda fruta:', segunda);
console.log('Restante das frutas:', restante);