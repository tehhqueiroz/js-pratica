const frutas = ['Uva', 'Banana', 'Kiwi', 'Maçã', 'Morango'];

frutas.splice(2, 1);
console.log(`Depois de remover ${frutas}/`);

for(let i = 0; i < frutas.length; i++){
    console.log('índice: ', i)
    console.log(frutas[i])
}


console.log('\n\nUsando forEach:')
frutas.forEach((valor, indice) => {
    console.log('índice: ', indice, valor)
})

frutas.forEach(fruta => { 
console.log(fruta); 
}); 

console.log('usando for of:')
for (const fruta of frutas) {
    console.log('fruta da vez: ', fruta)
}

for (let fruta of frutas) { 
console.log(fruta); 
} 

