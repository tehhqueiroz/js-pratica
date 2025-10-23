const livro = {
  titulo: "O Hobbit",
  autor: "J.R.R. Tolkien",
  detalhes: {
    paginas: 310,
    publicado: true
  }
};

let propriedade = "autor";
console.log(livro[propriedade]); // Acesso dinâmico → J.R.R. Tolkien
console.log(livro.detalhes.paginas); // Acesso direto → 310