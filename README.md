# 🚗 Teste Técnico Seidor — Web API
📅 **Data:** 20/12/2025

Este projeto consiste em uma **Web API robusta e bem estruturada** para o gerenciamento de **motoristas**, **automóveis** e do **registro de utilização dos veículos**.

O foco principal é garantir:
- **Integridade dos dados**
- **Regras de negócio bem definidas**
- **Prevenção de conflitos de uso de veículos**
- **Código escalável, testável e de fácil manutenção**

---

## 🧠 Contexto da Solução

A API foi projetada para controlar cenários onde:
- Um motorista **não pode utilizar dois veículos simultaneamente**
- Um veículo **não pode estar em uso por mais de um motorista**
- Todas as operações seguem **validações rigorosas**
- Erros são tratados de forma **centralizada e padronizada**

---

## 🛠 Tecnologias Utilizadas

- **Node.js** com **TypeScript**
- **Express** — Framework web
- **Zod** — Validação de schemas e regras de entrada
- **Jest** — Testes unitários e validação das regras de negócio
- **Swagger** — Documentação da API (OpenAPI 3.0)

---

## 📁 Arquitetura

O projeto segue uma separação clara de responsabilidades, priorizando:
- **Controllers** para entrada e saída de dados
- **Services** para regras de negócio
- **Schemas** para validação
- **Middlewares** para tratamento de erros e segurança
- **Testes** focados em cenários críticos

Essa abordagem facilita manutenção, testes e futuras evoluções.

---

## 🚀 Como Executar o Projeto

### Instalação

Clone o repositório e instale as dependências:

```bash
npm install
```


### Executando em Ambiente de Desenvolvimento
```bash
npm run dev
```

### Executando Testes
```bash
npm test
```

### Documentação da API

```bash
http://localhost:3004/api-docs/#/
```
