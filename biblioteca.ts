// Sistema de Biblioteca com Menu
import * as readline from "readline";

// Classe que representa um livro
class Livro {
  codigo: number;
  titulo: string;
  autor: string;
  disponivel: boolean;

  constructor(codigo: number, titulo: string, autor: string) {
    this.codigo = codigo;
    this.titulo = titulo;
    this.autor = autor;
    this.disponivel = true; // todo livro começa disponível
  }
}

// Classe que gerencia os livros
class Biblioteca {
  private acervo: Livro[] = [];

  // Adiciona livro
  adicionarLivro(livro: Livro): void {
    this.acervo.push(livro);
    console.log(`\nLivro "${livro.titulo}" cadastrado! Código: ${livro.codigo}`);
  }

  // Empresta livro
  registrarEmprestimo(codigo: number): void {
    const livro = this.acervo.find(l => l.codigo === codigo);
    if (!livro) {
      console.log("\nLivro não encontrado.");
      return;
    }
    if (!livro.disponivel) {
      console.log(`\nO livro "${livro.titulo}" já está emprestado.`);
      return;
    }
    livro.disponivel = false;
    console.log(`\nEmpréstimo feito! Livro: "${livro.titulo}"`);
  }

  // Verifica se está disponível
  consultarDisponibilidade(codigo: number): void {
    const livro = this.acervo.find(l => l.codigo === codigo);
    if (!livro) {
      console.log("\nLivro não encontrado.");
      return;
    }
    const status = livro.disponivel ? "Disponível" : "Emprestado";
    console.log(`\n"${livro.titulo}" - ${livro.autor} => ${status}`);
  }

  // Lista todos
  listarTodos(): void {
    if (this.acervo.length === 0) {
      console.log("\nNenhum livro cadastrado.");
      return;
    }
    console.log("\n--- Acervo ---");
    for (const l of this.acervo) {
      const status = l.disponivel ? "Disponível" : "Emprestado";
      console.log(`[${l.codigo}] ${l.titulo} - ${l.autor} | ${status}`);
    }
  }

  // Gera próximo código automaticamente
  proximoCodigo(): number {
    return this.acervo.length + 1;
  }
}

// Configuração do terminal para ler o que o usuário digita
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function pergunta(texto: string): Promise<string> {
  return new Promise(resolve => rl.question(texto, resolve));
}

// Programa principal
const biblioteca = new Biblioteca();

async function main() {
  let rodando = true;

  while (rodando) {
    console.log("\n=== MENU ===");
    console.log("1 - Cadastrar livro");
    console.log("2 - Emprestar livro");
    console.log("3 - Consultar disponibilidade");
    console.log("4 - Listar todos os livros");
    console.log("0 - Sair");

    const opcao = await pergunta("\nEscolha: ");

    if (opcao === "1") {
      const titulo = await pergunta("Título: ");
      const autor = await pergunta("Autor: ");
      biblioteca.adicionarLivro(new Livro(biblioteca.proximoCodigo(), titulo, autor));

    } else if (opcao === "2") {
      biblioteca.listarTodos();
      const codigo = parseInt(await pergunta("Código do livro para emprestar: "));
      biblioteca.registrarEmprestimo(codigo);

    } else if (opcao === "3") {
      biblioteca.listarTodos();
      const codigo = parseInt(await pergunta("Código do livro para consultar: "));
      biblioteca.consultarDisponibilidade(codigo);

    } else if (opcao === "4") {
      biblioteca.listarTodos();

    } else if (opcao === "0") {
      console.log("\nAté logo!");
      rodando = false;

    } else {
      console.log("\nOpção inválida.");
    }
  }

  rl.close();
}

main();