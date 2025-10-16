function mostraNome() {
   let nome = "stevan";
    let idade = 15;
    console.log(`Olá ${nome}, você tem ${idade} anos.`);
    console.log(typeof nome);

}

mostraNome();

const idade = 20; 
const maiorDeIdade = idade >= 18;
const possuiCNH = false;
const podeDirigir = maiorDeIdade && possuiCNH;

console.log("Pode dirigir? " + podeDirigir);

idade >= 18 ? console.log("maior de idade") : console.log("menor de idade");


let notaDoAluno = 7;

notaDoAluno >= 9 ? console.log("excelente") :
    notaDoAluno >= 7 ? console.log("bom") :
        notaDoAluno >= 4 ? console.log("mediano") :
            console.log("ok");


console.log('Início');

setTimeout(() => {
  console.log('Tarefa assíncrona concluída');
}, 1000);

console.log('Fim');


/*
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Dados obtidos');
    }, 1000);
  });
}

fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));

*/



  function fetchData(deuCerto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (deuCerto) {
        resolve("✅ Sucesso! Dados obtidos.");
      } else {
        reject("❌ Erro ao buscar dados.");
      }
    }, 1000);
  });
}

// Chamando com sucesso
fetchData(true)
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Chamando com erro
fetchData(false)
  .then(data => console.log(data))
  .catch(error => console.error(error));


/* -----------------------------------   */

/*
  function buscarDados() {
  return new Promise((resolve, reject) => {
    console.log("Buscando dados...");

    setTimeout(() => {
      // Simula sucesso
      resolve("✅ Dados recebidos do servidor!");
      
      // Se quiser simular erro, troque por:
      // reject("❌ Erro ao buscar dados!");
    }, 2000); // 2 segundos de espera
  });
}

// Função principal com async/await
async function executar() {
  try {
    console.log("Iniciando execução...");
    
    // Espera a Promise de buscarDados terminar
    const resultado = await buscarDados();
    
    console.log("Resultado:", resultado);
    console.log("Finalizando execução.");
  } catch (erro) {
    console.error("Ocorreu um erro:", erro);
  }
}

// Chama a função principal
executar();

*/

const palavra = "exemplo";
// Uso incorreto: pode acessar 'undefined'
for (let i = 0; i <= palavra.length; i++) {
  console.log(palavra[i]);
}

// Uso correto: acessa apenas posições válidas
for (let i = 0; i < palavra.length; i++) {
  console.log(palavra[i]);
}



const palavro = "exemplo";

for (const caractere of palavro) {
  console.log(caractere);
}


/* --------------- */
const calcularDobroDeUm = (numero) => {
    return numero * 2
}

console.log(calcularDobroDeUm(3));