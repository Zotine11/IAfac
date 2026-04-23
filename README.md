# Sistema de Apontamento de Horas (Suporte)

Projeto full stack com **React + Node.js + SQLite** para apontamento de horas com autenticação, área administrativa e integração desacoplada com API externa de chamados.

## Arquitetura

- `frontend/`: React (Vite), rotas protegidas, login, dashboard com formulário inline e área admin.
- `backend/`: Express organizado em camadas (`routes`, `controllers`, `services`, `repositories`, `middlewares`, `adapters`).
- `backend/db`: migrations e seed com usuários e tarefas iniciais.

## Pré-requisitos

- Node.js 20+
- npm 10+

## Instalação

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run install:all
```

## Banco de dados (SQLite)

Cria banco automaticamente com migrations e seed:

```bash
npm run db:migrate -w backend
npm run db:seed -w backend
```

Usuários iniciais (seed):
- Admin: `admin` / `Admin@123`
- Comum: `suporte` / `User@123`

## Executar em desenvolvimento

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## Endpoints principais

- `POST /api/auth/login`
- `GET /api/users/me`
- `GET /api/users` (admin)
- `POST /api/users` (admin)
- `GET /api/tasks?date=YYYY-MM-DD`
- `POST /api/tasks`
- `GET /api/tickets/:ticketNumber`

## Integração com API de chamados

A integração é isolada no adapter `backend/src/adapters/ticketApiAdapter.js`.

Modos:
- `TICKET_MODE=mock`: usa fallback local para desenvolvimento.
- `TICKET_MODE=live`: chama API externa real.

Configurações disponíveis:
- `EXTERNAL_API_BASE_URL`
- `TICKET_AUTH_TYPE=bearer|basic`
- `EXTERNAL_API_TOKEN`
- `EXTERNAL_API_USER`
- `EXTERNAL_API_PASSWORD`
- `EXTERNAL_API_TIMEOUT_MS`

Tratamento implementado para:
- número inválido
- chamado não encontrado
- timeout
- falha da API
- credenciais inválidas

## Migração futura para PostgreSQL

O backend já usa `knex` com abstração para `sqlite3` e `pg` por variável `DB_CLIENT`.
Para migrar:
1. Instalar driver `pg`.
2. Configurar `DB_CLIENT=pg` + credenciais.
3. Rodar migrations/seed.

## Fluxo funcional entregue

- Login por usuário/senha (sem cadastro público).
- Dashboard com tarefas do dia + total de horas.
- Botão **CADASTRAR TAREFA** com expansão inline na própria tela (sem modal/sem navegação).
- Tipo de apontamento: **Duração** (horas/minutos) ou **Período** (início/fim).
- Busca automática de chamado via backend ao sair do campo (onBlur).
- Persistência de `ticket_title` e `client_name` no histórico.
- Área admin para listar e criar usuários com papel `admin|user`.
