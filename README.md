# 📚 Sistema de Gerenciamento de Biblioteca

Exercício 1 – Disciplina de Programação Orientada a Objetos com TypeScript

---

## 📋 Descrição

Este programa simula o gerenciamento de uma biblioteca pública.
Ele permite cadastrar livros, registrar empréstimos e consultar a disponibilidade de cada livro.

---

## 🗂️ Estrutura do Projeto

```
biblioteca/
├── src/
│   └── biblioteca.ts   ← Código principal
├── package.json
├── tsconfig.json
└── README.md           ← Este arquivo
```

---

## ▶️ Como executar

### Pré-requisitos
- Node.js instalado (versão 16 ou superior)
- npm instalado (já vem com o Node.js)

### Passo a passo

1. Instale as dependências:
```bash
npm install
```

2. Compile e execute o programa:
```bash
npm start
```

---

## 🧪 Testes realizados

O programa executa automaticamente os seguintes testes:

### 1. Cadastro de livros
- Criação de 3 livros com a classe `Livro`
- Adição ao acervo com `adicionarLivro()`

### 2. Registro de empréstimo
- Empréstimo do livro de código 1 ✅
- Tentativa de emprestar o mesmo livro novamente (aviso de já emprestado) ⚠️
- Tentativa de emprestar livro inexistente (erro tratado) ❌

### 3. Consulta de disponibilidade
- Livro 1 → indisponível (foi emprestado)
- Livro 2 → disponível
- Código 50 → erro tratado com `try/catch`

---

## 💡 Conceitos utilizados

| Conceito          | Onde foi usado                          |
|-------------------|-----------------------------------------|
| Classes           | `Livro` e `Biblioteca`                  |
| Modificador `private` | Propriedade `acervo` da Biblioteca  |
| Tipagem estática  | Em todos os parâmetros e retornos       |
| Tratamento de erro | `try/catch` nas consultas              |
| Funções           | `cadastrarLivros`, `realizarEmprestimo`, `verificarDisponibilidade` |
