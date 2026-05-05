# Sistema de Gerenciamento de Biblioteca

## Como executar

1. Instalar o TypeScript e o ts-node (só precisa fazer uma vez):
```
npm init -y

npm install typescript ts-node

npx tsc --init

npm install -g ts-node typescript
```

2. Rodar o programa:
```
ts-node biblioteca.ts
```

---

## O que o programa faz

Ao rodar, aparece um menu no terminal:

```
=== MENU ===
1 - Cadastrar livro
2 - Emprestar livro
3 - Consultar disponibilidade
4 - Listar todos os livros
0 - Sair
```

- **Opção 1:** Digita o título e o autor, o código é gerado automaticamente.
- **Opção 2:** Mostra o acervo e pede o código do livro para emprestar.
- **Opção 3:** Mostra o acervo e pede o código para ver se está disponível ou emprestado.
- **Opção 4:** Lista todos os livros com o status de cada um.
- **Opção 0:** Encerra o programa.

---

## Estrutura do código

- **Classe Livro:** representa um livro com código, título, autor e disponibilidade.
- **Classe Biblioteca:** gerencia o acervo com os métodos de cadastrar, emprestar, consultar e listar.
- **Função main:** controla o menu e lê o que o usuário digita no terminal.
