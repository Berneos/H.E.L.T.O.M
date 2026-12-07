# H.E.L.T.O.M

Projeto feito em equipe durante o **Hackafools**, hackathon realizado no IME-USP, em agosto de 2026.

A aplicação é uma interface com visual de "sistema" que mostra as **memórias**, **habilidades** e **traumas** de um personagem. Memórias e habilidades vêm de uma API REST com MongoDB; a página de traumas usa dados fixos no front-end.

## Equipe

| Pessoa | Parte no projeto |
|---|---|
| Breno Martins de Souza ([@Berneos](https://github.com/Berneos)) | Back-end (API, modelos, banco de dados, Swagger) |
| Júlio Antunes Estrela ([@JulioEstrela](https://github.com/JulioEstrela)) | Front-end |

## Tecnologias

**Back-end** (`back/`)
- Node.js + Express 5
- MongoDB com Mongoose
- Swagger UI (`swagger-ui-express`)
- dotenv e CORS

**Front-end** (`front/`)
- React 19 + Vite
- React Router

## Estrutura

```text
back/
  src/
    config/       conexão com o banco, seeder e especificação Swagger
    controllers/  recebem as requisições e validam os dados
    services/     regras de negócio e acesso ao banco
    models/       schemas do Mongoose (Memoria, Skill, Pessoa)
    routes.js     definição das rotas
    server.js     ponto de entrada da API
front/
  src/
    api/          chamadas à API (com mocks opcionais)
    pages/        Home, Memórias, Habilidades e Traumas
    components/   cabeçalho
```

## Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Status da API |
| GET | `/memory/` | Lista todas as memórias |
| GET | `/memory/:keyword` | Busca memórias pela palavra-chave |
| POST | `/memory/` | Cria uma memória (`titulo` e `data` são obrigatórios) |
| PATCH | `/memory/` | Atualiza uma memória (`id` no corpo) |
| DELETE | `/memory/` | Remove uma memória (`id` no corpo) |
| GET | `/skill/` | Lista todas as habilidades |
| POST | `/skill/` | Cria uma habilidade (`nome` e `data` são obrigatórios) |
| PATCH | `/skill/` | Atualiza uma habilidade (`id` no corpo) |
| DELETE | `/skill/` | Remove uma habilidade (`id` no corpo) |

A documentação interativa fica em `http://localhost:3000/api-docs` com a API rodando.

As memórias aceitam imagem em base64 (pura ou como *data URI*) e um campo `integrity` de 0 a 100.

## Como executar

### Pré-requisitos

- Node.js e npm
- Um banco MongoDB (local ou MongoDB Atlas)

### Back-end

```bash
cd back
npm install
cp src/.env.example .env   # depois edite .env e coloque sua DATABASE_URL
npm run dev
```

A API sobe em `http://localhost:3000` (ou na porta definida em `PORT`). Ao iniciar, o servidor executa o seeder `src/config/seeder.js`, que popula o banco com dados iniciais.

Se `DATABASE_URL` não estiver definida, o servidor para com uma mensagem de erro.

### Front-end

```bash
cd front
npm install
npm run dev
```

O Vite mostra no terminal o endereço do front-end. Em desenvolvimento, ele repassa as chamadas para `/memory`, `/skill` e `/api-docs` ao back-end em `http://localhost:3000`.

Para usar o front-end sem back-end, copie `front/.env.example` para `front/.env` e defina:

```env
VITE_USE_MEMORIAS_MOCK=true
VITE_USE_SKILLS_MOCK=true
```

## Limitações conhecidas

- A API não tem autenticação: qualquer pessoa com acesso a ela pode criar, editar ou apagar dados. Para um protótipo de hackathon isso é aceitável, mas não para produção.
