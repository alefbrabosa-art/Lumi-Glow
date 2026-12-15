# ✨ LumiGlow — Sistema Full Stack (TCC)

Sistema web Full Stack desenvolvido para o gerenciamento de **Clientes** e **Procedimentos** estéticos da **LumiGlow**, integrando uma interface Front-End responsiva a uma API RESTful em Node.js com arquitetura MVC, validação de dados via Zod e persistência em banco de dados com Prisma ORM.

---

## 🏗️ Arquitetura do Projeto (Padrão MVC)

O projeto está dividido entre a interface do cliente (Front-End) e o servidor (Back-End), organizado em camadas com responsabilidades bem definidas:

```text
├── backend/
│   ├── prisma/                  # Camada de Dados: Schema, migrations e seed do banco
│   │   ├── migrations/          # Histórico de versionamento do banco de dados
│   │   ├── schema.prisma        # Modelagem das entidades (Cliente e Procedimento)
│   │   └── seed.js              # Script para popular o banco com dados iniciais
│   ├── src/
│   │   ├── configuracao/        # Instância e exportação do Prisma Client (prisma.js)
│   │   ├── controladores/       # Regras de negócio, consultas ao Prisma e respostas HTTP
│   │   │   ├── clienteController.js
│   │   │   └── procedimentoController.js
│   │   ├── esquemas/            # Contratos de validação de entrada com Zod
│   │   │   ├── schemasCliente.js
│   │   │   └── schemasprocedimentos.js
│   │   ├── middlewares/         # Interceptadores de validação (next()) e tratamento de erros
│   │   │   ├── validacaoCliente.js
│   │   │   └── validacaoProcedimento.js
│   │   ├── modelos/             # Abstração e manipulação de dados das entidades
│   │   │   ├── ClienteModel.js
│   │   │   └── ProcedimentoModel.js
│   │   ├── rotas/               # Definição dos endpoints da API e direcionamento
│   │   │   ├── Index.js
│   │   │   ├── clienteRoutes.js
│   │   │   └── procedimentoRoutes.js
│   │   └── app.js               # Configuração do Express, CORS e middlewares globais
│   ├── package.json             # Dependências e scripts do servidor
│   └── servidor.js              # Ponto de entrada que inicializa o servidor HTTP
├── estilo/                      # Folhas de estilo CSS
├── funcionalidades/             # Scripts de integração e funcionalidades do sistema
├── html/                        # Páginas internas do sistema
├── imagens/                     # Recursos visuais e ativos estáticos
├── roteiro/                     # Scripts de autenticação, cadastro e navegação (Fetch API)
├── index.html                   # Página inicial
├── login.html                   # Tela de autenticação
└── cadastro.html                # Tela de registro
```

### Divisão de Responsabilidades no Back-End:
* **Prisma (`prisma/` & `configuracao/`):** Gerencia a conexão com o banco de dados e executa as operações de CRUD (`findMany`, `findUnique`, `create`, `update`, `delete`).
* **Rotas (`rotas/`):** Recebem as requisições HTTP (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) e encaminham para os middlewares e controladores correspondentes.
* **Esquemas e Middlewares (`esquemas/` & `middlewares/`):** Atuam como escudo da aplicação utilizando **Zod**, validando o corpo das requisições (`req.body`) e bloqueando dados inválidos (HTTP `400`) antes de chegarem ao banco.
* **Controladores e Modelos (`controladores/` & `modelos/`):** Contêm a lógica de negócio, realizam a comunicação com o banco de dados via Prisma Client e retornam os status HTTP adequados (`200`, `201`, `204`, `404`, `500`).

---

## 🔐 Variáveis de Ambiente

Antes de rodar o Back-End, crie um arquivo chamado **`.env`** dentro da pasta `backend/` (este arquivo é ignorado pelo Git por segurança) e configure a string de conexão com o banco de dados:

```env
# String de conexão do banco de dados utilizado pelo Prisma ORM
DATABASE_URL="file:./dev.db"

# Porta em que o servidor Node/Express irá rodar (opcional, padrão 3000)
PORT=3000
```
*(Nota: Caso utilize MySQL ou PostgreSQL em produção, substitua a `DATABASE_URL` pela string correspondente, ex: `mysql://usuario:senha@localhost:3306/lumiglow`).*

---

## 🚀 Como Rodar o Projeto

### 1. Pré-requisitos
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* Gerenciador de pacotes `npm`

### 2. Configurando e Rodando o Back-End
Abra o terminal, navegue até a pasta `backend/` e instale as dependências:

```bash
cd backend
npm install
```

### 3. Comandos do Prisma ORM (Banco de Dados)
Com o arquivo `.env` configurado, execute os comandos abaixo para preparar o banco de dados:

* **Gerar o Prisma Client** (sincroniza os tipos e métodos do Prisma com o schema):
  ```bash
  npx prisma generate
  ```

* **Executar as Migrations** (cria as tabelas no banco de dados):
  ```bash
  npx prisma migrate dev
  ```

* **Popular o Banco de Dados (Seed)** *(opcional, caso deseje inserir dados iniciais)*:
  ```bash
  npx prisma db seed
  ```

* **Abrir o Prisma Studio** *(interface visual no navegador para inspecionar e editar tabelas)*:
  ```bash
  npx prisma studio
  ```

### 4. Iniciando o Servidor
Ainda dentro da pasta `backend/`, inicie a API:

```bash
node servidor.js
```
*(Ou utilize `npm start` / `npm run dev`, conforme configurado nos scripts do seu `package.json`).*

### 5. Rodando o Front-End
1. Certifique-se de que o servidor Back-End esteja em execução.
2. Abra o arquivo `index.html` (ou `login.html` / `cadastro.html`) no navegador — recomenda-se utilizar a extensão **Live Server** no VS Code para evitar bloqueios de CORS durante a comunicação via `fetch()`.
