# Website Institucional Enactus UFRA

> Status do projeto: em desenvolvimento

Repositório do novo website institucional da **Enactus UFRA** (Universidade Federal Rural da Amazônia). O site centraliza os projetos de impacto socioambiental, impactos gerados, notícias, comitês, processo seletivo e a história do time, servindo como portal oficial para a comunidade acadêmica e parceiros externos.

O site anterior foi construído em WordPress com Elementor. Esta versão o substitui por uma aplicação própria, com front-end em React e API em Node.js.

---

## Decisões de arquitetura

### Por que sair do WordPress

- Controle total sobre o layout, a identidade visual e o comportamento das páginas.
- Regras de negócio próprias, como o botão "Fazer Parte", que só aparece quando há processo seletivo com inscrições abertas.
- Suporte a dois idiomas (PT-BR e EN) integrado ao código.
- Redução da dependência de plugins de terceiros e de atualizações externas.

### O risco principal: continuidade

A rotatividade de membros em um time universitário é alta. Um site em React e Node corre o risco de ficar sem manutenção quando os desenvolvedores atuais saírem. Para mitigar isso, o projeto adota:

- **Painel administrativo próprio (`/admin`)**, para que membros não técnicos publiquem notícias, projetos e impactos e abram ou fechem inscrições sem tocar em código.
- **TypeScript** em todo o projeto, o que facilita a leitura e a manutenção por quem chega depois.
- **Ambiente reproduzível** com Docker Compose, que sobe banco e API com um comando.
- **Documentação de passagem** na pasta `docs/`, com guias de deploy, backup e uso do painel.
- **Dependências enxutas**, evitando bibliotecas que exijam conhecimento raro.

---

## Stack tecnológica

| Camada | Tecnologia |
|---|---|
| Front-end | React, Vite, React Router, react-i18next |
| API | Node.js, Express, TypeScript, Zod |
| Banco de dados | PostgreSQL, Prisma |
| Autenticação | JWT em cookie httpOnly, perfis `admin` e `editor` |
| Upload de imagens | Multer e sharp (redimensiona e converte para WebP), gravando no PostgreSQL |
| E-mail | Nodemailer ou Resend |
| Ambiente local | Docker Compose |
| Versionamento | Git e GitHub |

---

## Funcionalidades

- Páginas públicas: Home, Institucional, Projetos, Impactos, Comunicação, Participação e Contato.
- Seleção de idioma (PT-BR e EN).
- Seção de comitês: Projetos, Comunicação, Finanças, Relacionamento, Pessoas e Estratégia.
- Fluxo "Fazer Parte" condicionado à abertura de processo seletivo.
- Formulário de contato com envio de e-mail.
- Painel administrativo com CRUD de projetos, impactos, notícias, comitês, parceiros e membros.
- Configuração global do site (inscrições abertas, datas, texto do banner).

---

## Estrutura do repositório

```text
enactus-ufra/
├── apps/
│   ├── web/                  # Front-end (React + Vite)
│   │   └── src/
│   │       ├── pages/
│   │       ├── components/
│   │       ├── admin/        # Telas do painel administrativo
│   │       └── i18n/         # Traduções PT-BR e EN
│   └── api/                  # Back-end (Node + Express + Prisma)
│       ├── prisma/           # schema.prisma e migrações
│       └── src/
│           ├── modules/      # auth, settings, projetos, noticias, etc.
│           ├── middlewares/
│           └── server.ts
├── docs/                     # Guias de deploy, backup e uso do painel
├── docker-compose.yml
├── package.json              # Workspaces
└── README.md
```

---

## Como rodar localmente

Pré-requisitos: Node.js 20 ou superior, Docker e Git.

```bash
# 1. Clonar o repositório
git clone https://github.com/<organizacao>/enactus-ufra.git
cd enactus-ufra

# 2. Instalar as dependências
npm install

# 3. Configurar as variáveis de ambiente
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# 4. Subir o banco de dados
docker compose up -d

# 5. Rodar as migrações
npm run db:migrate --workspace api

# 6. Iniciar API e front-end
npm run dev
```

O front-end fica em `http://localhost:5173` e a API em `http://localhost:3333`.

---

## Deploy

O projeto precisa ter custo zero, então toda a infraestrutura usa planos gratuitos.

- **Front-end:** Cloudflare Pages ou Netlify (plano gratuito para sites estáticos).
- **API:** Render (plano gratuito de web service).
- **Banco de dados:** PostgreSQL gratuito (Neon ou Supabase).
- **Imagens:** gravadas no próprio PostgreSQL, já comprimidas em WebP e com limite de tamanho por arquivo. Isso evita depender de disco persistente ou de serviço de armazenamento, que os planos gratuitos não oferecem de forma confiável.
- **Backup:** dump periódico do banco, que inclui as imagens. Guardar uma cópia fora da plataforma.

### Limites do plano gratuito

- A API entra em modo de espera após um período sem acesso, e a primeira visita seguinte demora para responder. Um monitor gratuito que acessa a API a cada poucos minutos ameniza o problema.
- O banco gratuito tem limite de armazenamento. Por isso as imagens são comprimidas e o painel rejeita arquivos grandes.
- Planos gratuitos mudam com frequência. Antes de cada troca de hospedagem, confirmar nas páginas oficiais os limites e o prazo de validade do banco.

Os passos detalhados ficam em `docs/deploy.md`.

---

## Identidade visual

Paleta baseada no vinho e no amarelo da marca Enactus UFRA. Os tokens de cor e tipografia ficam centralizados em `apps/web/src/styles/`.

---

## Contribuição

1. Crie uma branch a partir de `main`: `git checkout -b feature/nome-da-mudanca`.
2. Faça commits pequenos e descritivos.
3. Abra um Pull Request descrevendo o que mudou e como testar.

---

## Contato

Enactus UFRA, Avenida Perimetral, 2501, Terra Firme, Belém, PA, CEP 66077-830.
