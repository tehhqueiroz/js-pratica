let pessoa = {
  nome: 'Maria',
  idade: 28,
  apresentar() {
    console.log('Olá, meu nome é ' + this.nome);
  }
};

let outraPessoa = {
  nome: 'João',
  apresentar: pessoa.apresentar
};

pessoa.apresentar();      // Olá, meu nome é Maria
outraPessoa.apresentar(); // Olá, meu nome é João