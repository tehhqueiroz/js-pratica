const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const numerosPares = numeros.filter((numero) => {
    return numero % 2 === 0;
});

console.log('Todos os números:', numeros);
console.log('Todos os números pares:', numerosPares);


const numerosDobrados = numeros.map((numero) => {
    return numero * 2;
});

let arrayComDuplicatas = [1, 2, 2, 3, 4, 4, 5]; 
let arraySemDuplicatas = [...new Set(arrayComDuplicatas)]; 
console.log('array com duplicatas: ', arrayComDuplicatas);
console.log('array sem duplicatas: ', arraySemDuplicatas);