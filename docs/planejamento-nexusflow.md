# Projeto de Portfólio: NexusFlow

## Plataforma modular para gestão de projetos, equipes e indicadores

## Visão geral

O **NexusFlow** é uma plataforma web para planejamento, acompanhamento e análise de projetos de pequenas empresas, startups, equipes acadêmicas e organizações.

O sistema permitirá que equipes criem projetos, organizem tarefas, definam responsáveis, acompanhem prazos, visualizem indicadores, trabalhem com conectividade limitada e publiquem páginas públicas com os resultados dos projetos.

O NexusFlow começará como uma SPA relativamente simples e evoluirá até uma plataforma modular composta por micro front-ends, renderização no servidor, recursos PWA, funções serverless, segurança, inteligência artificial e processamento com WebAssembly.

---

# 1. Escolha do projeto

## 1.1 Problema resolvido

Equipes pequenas frequentemente utilizam várias ferramentas separadas para organizar projetos, controlar tarefas, acompanhar prazos, registrar membros, monitorar indicadores, gerar relatórios, apresentar resultados e compartilhar informações publicamente. Essa fragmentação dificulta o acompanhamento do trabalho e aumenta a chance de informações ficarem desatualizadas. O NexusFlow centralizará essas atividades em uma única plataforma.

## 1.2 Usuários finais

- equipes de desenvolvimento;
- startups e agências;
- empresas de pequeno e médio porte;
- equipes acadêmicas;
- organizações sem fins lucrativos;
- gestores de projetos e líderes técnicos;
- colaboradores e analistas.

## 1.3 Perfis de usuário

### Administrador

Gerencia a organização, usuários, permissões e configurações.

### Gestor de projetos

Cria projetos, define equipes, acompanha tarefas e consulta indicadores.

### Colaborador

Visualiza e atualiza as tarefas pelas quais é responsável.

### Visitante

Acessa páginas públicas de projetos e resultados publicados pela organização.

## 1.4 Funcionalidades principais

- cadastro e gerenciamento de projetos e membros;
- quadro Kanban, pesquisa, filtros e acompanhamento de prazos;
- dashboard, indicadores, relatórios e exportações;
- integração com APIs externas;
- comentários, histórico, autenticação, autorização e notificações;
- páginas públicas;
- funcionamento offline e instalação como PWA;
- micro front-ends, funções serverless e WebAssembly;
- prototipação de interfaces com inteligência artificial.

## 1.5 Valor para o portfólio

O NexusFlow permite demonstrar evolução arquitetural, organização do código, domínio de React, abstração de APIs, gerenciamento de estado, micro front-ends, bundlers, SSR, PWA, segurança, testes, CI/CD, documentação técnica e decisões arquiteturais. O sistema representa um problema real de negócio e evita a aparência de um simples exercício acadêmico.

---

# 2. Planejamento por unidades

Como a Unidade 2 já foi concluída, o desenvolvimento deve começar com uma fase de consolidação das Unidades 1 e 2. A Unidade 1 contém os fundamentos da primeira versão funcional e deve ser implementada de forma mais rápida, aplicando desde o início os conhecimentos arquiteturais da Unidade 2.

## Unidade 1 — Fundamentos, SPA e integração com APIs

### Objetivo

Construir a primeira versão funcional como uma Single Page Application para consultar projetos, visualizar detalhes e consumir dados externos.

### Conceitos aplicados

- HTML semântico, CSS e JavaScript;
- React e comparação com Angular e Vue;
- arquitetura SPA e roteamento no cliente;
- integração com APIs;
- estados de carregamento e erro;
- componentização.

### Funcionalidades

- página inicial, listagem e detalhes de projetos;
- pesquisa e filtros por status e prioridade;
- criação, edição e exclusão;
- persistência inicial em `localStorage`;
- integração externa e tratamento de carregamento e erros;
- página 404 e navegação sem recarregamento completo.

### Integração com GitHub

Um projeto poderá ser associado a um repositório e exibir nome, descrição, linguagem principal, estrelas, issues abertas e data da última atualização.

### Estrutura inicial

```text
src/
├── app/
│   ├── App.tsx
│   ├── routes.tsx
│   └── providers.tsx
├── components/
│   ├── Button/
│   ├── Input/
│   ├── Loading/
│   ├── ErrorMessage/
│   └── ProjectCard/
├── pages/
│   ├── HomePage.tsx
│   ├── ProjectsPage.tsx
│   ├── ProjectDetailsPage.tsx
│   ├── ProjectFormPage.tsx
│   └── NotFoundPage.tsx
├── services/
│   ├── github.service.ts
│   └── storage.service.ts
├── hooks/useProjects.ts
├── models/project.ts
├── utils/project-filters.ts
├── styles/global.css
└── main.tsx
```

### Dificuldades e aprendizados

Os principais desafios serão compreender renderização, estado local, propriedades, armazenamento, assincronismo, respostas da API, rotas e limites de componentes. Ao final, deverão estar claros o funcionamento de uma SPA, a divisão em componentes, o consumo de APIs, os estados de carregamento/sucesso/erro, a navegação e a persistência no navegador.

### Entrega

**NexusFlow 1.0 — Catálogo de projetos:** cadastro, listagem, pesquisa, edição e visualização de projetos, incluindo dados de repositórios do GitHub.

## Unidade 2 — Arquitetura CSS, Clean Architecture, bundlers e Flux

### Objetivo

Transformar a aplicação inicial em uma base escalável e organizada, melhorando sua qualidade interna.

### Conceitos aplicados

- BEM, OOCSS, CSS funcional, CSS-in-JS e pré-processadores;
- bundlers e otimização;
- Clean Architecture e arquitetura modular;
- Flux;
- Container e Presentational Components.

### Estratégia de CSS

Comparar componentes com CSS Modules e BEM, tokens globais com Sass, uma página com CSS funcional e um componente com CSS-in-JS. Depois, documentar a decisão. A recomendação é usar Sass para tokens, mixins e estilos globais; CSS Modules para isolamento; BEM para classes compostas; variáveis CSS para temas; e componentes visuais reutilizáveis.

### Funcionalidades

- gerenciamento de tarefas, prioridades, prazos e responsáveis;
- Kanban e filtros;
- indicadores por projeto;
- temas claro e escuro;
- componentes reutilizáveis;
- estado global e persistência centralizada;
- carregamento tardio de páginas.

### Fluxo de dados

```text
Interface
   ↓
Action
   ↓
Store/Reducer
   ↓
Novo estado
   ↓
Interface atualizada
```

Redux Toolkit é recomendado para evidenciar a arquitetura Flux; Zustand é uma alternativa mais simples.

### Estrutura modular

```text
src/
├── app/
│   ├── store/
│   ├── routes/
│   └── providers/
├── core/
│   ├── entities/
│   ├── repositories/
│   └── use-cases/
├── infrastructure/
│   ├── api/
│   ├── repositories/
│   └── storage/
├── features/
│   ├── projects/
│   ├── tasks/
│   └── dashboard/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── styles/
│   ├── types/
│   └── utils/
└── presentation/
    ├── layouts/
    └── pages/
```

### Bundler

Usar Vite inicialmente e manter um laboratório com configuração manual de webpack. O experimento deve conter ponto de entrada, saída, loaders, plugins, variáveis de ambiente, divisão de código, aliases, análise de bundle e configurações de desenvolvimento e produção.

### Dificuldades e aprendizados

Os desafios incluem separar negócio e interface, inverter dependências, definir limites, organizar estado global, implementar arrastar e soltar, otimizar o bundle e decidir compartilhamentos. Os aprendizados abrangem Clean Architecture, módulos por funcionalidade, fluxo unidirecional, estado, design system, CSS, bundlers, componentes de apresentação e repositórios.

### Entrega

**NexusFlow 2.0 — Gestão modular de projetos e tarefas:** gerenciamento de projetos e tarefas em Kanban, com arquitetura modular, design system e estado global.

## Unidade 3 — Micro front-ends, monorepo e SSR

### Objetivo

Transformar o NexusFlow em uma plataforma composta por aplicações independentes.

### Conceitos aplicados

Micro front-ends, single-spa, Module Federation, integração por funções, monorepo, SSR, domínios de negócio, contratos entre aplicações e compartilhamento controlado de dependências.

### Divisão dos micro front-ends

- **`shell`:** layout, menu, autenticação, roteamento global, carregamento dos módulos, falhas e contexto;
- **`projects`:** projetos, tarefas, Kanban, membros e prazos, em React;
- **`analytics`:** dashboards, gráficos, indicadores e relatórios, podendo usar Vue;
- **`admin`:** usuários, perfis, permissões e configurações, podendo usar Angular;
- **`public-portal`:** página pública com Next.js e SSR.

Antes da arquitetura final, criar laboratórios de integração por função JavaScript, single-spa e Module Federation. Adotar Module Federation como solução principal e manter single-spa em branch ou laboratório.

### Monorepo

```text
nexusflow/
├── apps/
│   ├── shell/
│   ├── projects/
│   ├── analytics/
│   ├── admin/
│   ├── public-portal/
│   └── mock-api/
├── packages/
│   ├── design-system/
│   ├── auth/
│   ├── contracts/
│   ├── eslint-config/
│   ├── tsconfig/
│   ├── observability/
│   └── test-utils/
├── docs/
├── infrastructure/
├── scripts/
├── package.json
└── README.md
```

### Funcionalidades

Autenticação e sessão centralizadas, módulos independentes, dashboard, gráficos, portal público indexável, design system compartilhado, fallback de módulos, contratos tipados e carregamento sob demanda.

O portal público usará SSR para melhorar a primeira apresentação, fornecer metadados, permitir compartilhamento e URLs públicas, e comparar renderização no cliente e no servidor.

### Comunicação

Usar contratos explícitos, eventos do navegador, barramento tipado, rotas e propriedades. Compartilhar armazenamento apenas para autenticação e usar APIs como fonte principal. Não compartilhar todo o estado global, evitando forte acoplamento.

### Entrega

**NexusFlow 3.0 — Plataforma distribuída:** micro front-ends independentes, shell principal e portal público renderizado no servidor.

## Unidade 4 — Serverless, PWA, WebAssembly, segurança e IA

### Objetivo

Adicionar recursos de plataforma, desempenho, segurança, disponibilidade e experiência do usuário.

### Funcionalidades

- instalação, funcionamento offline, cache e fila de atualizações;
- sincronização e notificações;
- relatórios, funções serverless e WebAssembly;
- auditoria de segurança;
- prototipação de interfaces com IA.

### Serverless

Criar funções para relatórios, notificações, convites, webhooks, resumos, URLs temporárias e tarefas agendadas:

```text
apps/functions/
├── generate-report/
├── send-notification/
├── invite-member/
├── github-webhook/
└── summarize-project/
```

### PWA

Adicionar manifesto, ícones, service worker, cache de recursos e projetos recentes, fallback offline, estratégia stale-while-revalidate, atualização controlada, indicador de conexão, fila de comandos e instalação.

### WebAssembly

Criar um analisador de cronogramas e CSV em Rust para validar arquivos, calcular duração, identificar atrasos, distribuir tarefas por responsável, agregar grandes volumes e gerar dados para gráficos. Comparar o desempenho com JavaScript e documentar a justificativa.

### Segurança

Aplicar validação, sanitização, prevenção a XSS, proteção de rotas, expiração de sessão, permissões, CSP, tratamento seguro de tokens, auditoria de dependências, limites e tipos de upload, prevenção de redirecionamentos, cabeçalhos e logs sem dados sensíveis. Usar o OWASP Top 10 como referência.

### Inteligência artificial

Usar Bolt ou ferramenta semelhante para gerar o protótipo do **Assistente de criação de projetos**, comparar com o design system, revisar acessibilidade e responsividade, reimplementar manualmente e documentar decisões. A IA poderá sugerir objetivo, descrição, entregáveis, riscos, marcos e tarefas, sempre com revisão humana antes de salvar.

### Entrega

**NexusFlow 4.0 — Plataforma inteligente, instalável e resiliente:** PWA com funções serverless, WebAssembly, IA e controles de segurança.

---

# 3. Roadmap completo

Estimativas para 8 a 10 horas semanais.

| Etapa | Objetivo | Tempo | Pré-requisitos |
| --- | --- | ---: | --- |
| 1. Definição do produto | Escopo, usuários, histórias e protótipo | 4–6 h | Nenhum |
| 2. Configuração inicial | React, TypeScript, lint e formatação | 3–4 h | Node.js, Git |
| 3. Design básico | Layout, tokens e componentes | 6–8 h | HTML e CSS |
| 4. SPA inicial | Rotas e páginas | 8–12 h | React básico |
| 5. CRUD de projetos | Criar, editar, listar e excluir | 10–14 h | Estado e formulários |
| 6. Integração externa | Repositórios do GitHub | 6–8 h | Promises e HTTP |
| 7. Testes da versão 1 | Filtros, formulários e serviços | 6–8 h | Unidade 1 |
| 8. Arquitetura CSS | Sass, CSS Modules, BEM e tokens | 8–10 h | CSS |
| 9. Clean Architecture | Domínio, casos de uso e infraestrutura | 12–16 h | TypeScript |
| 10. Gerenciamento de tarefas | Criar domínio de tarefas | 12–16 h | CRUD de projetos |
| 11. Kanban | Colunas e movimentação | 10–14 h | Estado global |
| 12. Flux | Store, actions e reducers | 8–12 h | Estado |
| 13. Bundler e otimização | Builds, aliases e code splitting | 8–12 h | Vite/webpack |
| 14. Design system | Componentes reutilizáveis | 8–12 h | Arquitetura CSS |
| 15. Migração para monorepo | Apps e packages | 8–12 h | Unidade 2 |
| 16. Laboratório single-spa | Integrar duas aplicações | 10–14 h | Micro front-ends |
| 17. Module Federation | Shell e remotes | 16–24 h | webpack |
| 18. Dashboard | Módulo analítico | 10–14 h | Gráficos e APIs |
| 19. Portal SSR | Páginas públicas com Next.js | 12–18 h | React e SSR |
| 20. Autenticação compartilhada | Sessão e permissões | 12–16 h | APIs e segurança |
| 21. PWA | Instalação e modo offline | 12–18 h | Service workers |
| 22. Funções serverless | Relatórios e notificações | 10–16 h | APIs |
| 23. WebAssembly | Analisador CSV com Rust | 16–24 h | Rust básico |
| 24. Segurança | Revisão e proteções | 10–16 h | Aplicação completa |
| 25. IA para MVP | Assistente de criação | 6–10 h | Interface consolidada |
| 26. Testes completos | Unidade, integração e ponta a ponta | 16–24 h | Todas as unidades |
| 27. Docker e CI/CD | Validação e deploy | 10–16 h | Git e containers |
| 28. Observabilidade | Logs, métricas e monitoramento | 8–12 h | Deploy |
| 29. Documentação final | README, diagramas e decisões | 8–12 h | Projeto final |
| 30. Apresentação | Vídeo, GIFs e publicação | 6–8 h | Aplicação implantada |

Estimativa total: **260 a 380 horas**, ou cerca de seis meses com dedicação semanal regular.

---

# 4. Arquitetura recomendada

## 4.1 Estratégia geral

A arquitetura evoluirá de uma SPA organizada por funcionalidades para Clean Architecture em um monólito modular e, por fim, para um monorepo com micro front-ends por domínio. Essa evolução e suas razões deverão ser documentadas.

## 4.2 Camadas

### Domain

Regras centrais: datas válidas de projetos, conclusão de tarefas, autorização para arquivamento e cálculo de atrasos. Não conhece React, HTTP ou banco de dados.

### Application

Casos de uso como criar projeto, listar e mover tarefas, convidar membro, gerar relatório e publicar projeto.

### Infrastructure

Cliente HTTP, GitHub, armazenamento local, repositórios, telemetria, autenticação e upload.

### Presentation

Páginas, componentes, formulários, hooks, adaptadores e estado visual.

## 4.3 Estrutura final

```text
nexusflow/
├── apps/
│   ├── shell/
│   ├── projects/
│   ├── analytics/
│   ├── admin/
│   ├── public-portal/
│   ├── api/
│   └── functions/
├── packages/
│   ├── domain/
│   ├── application/
│   ├── contracts/
│   ├── design-system/
│   ├── auth/
│   ├── http-client/
│   ├── observability/
│   ├── eslint-config/
│   ├── tsconfig/
│   └── test-utils/
├── wasm/schedule-analyzer/
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── terraform/
│   └── monitoring/
├── docs/
│   ├── architecture/
│   ├── adr/
│   ├── diagrams/
│   ├── api/
│   └── decisions/
├── scripts/
├── .github/
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── docker-compose.yml
├── package.json
└── README.md
```

## 4.4 Padrões

### Repository Pattern

```ts
export interface ProjectRepository {
  findAll(): Promise<Project[]>;
  findById(id: string): Promise<Project | null>;
  save(project: Project): Promise<void>;
  delete(id: string): Promise<void>;
}
```

Implementações possíveis: `LocalStorageProjectRepository`, `HttpProjectRepository`, `IndexedDbProjectRepository` e `InMemoryProjectRepository`.

### Outros padrões

- **Service Layer:** relatórios, notificações, arquivos e GitHub;
- **Dependency Injection:** dependências fornecidas externamente aos casos de uso;
- **Adapter:** converte dados externos em modelos internos;
- **Strategy:** cache, CSV/PDF, ordenação, indicadores e autenticação;
- **Observer/Event Bus:** comunicação controlada entre micro front-ends.

## 4.5 SOLID

Responsabilidade única por módulo; extensão por novas implementações; contratos substituíveis; interfaces pequenas e específicas; casos de uso dependentes de abstrações.

## 4.6 Separação de responsabilidades

Evite um componente que simultaneamente chama APIs, valida negócio, formata dados, controla modal, manipula estado global e renderiza a página inteira.

```text
Página
  → Hook de apresentação
    → Caso de uso
      → Repositório
        → API
```

---

# 5. Tecnologias recomendadas

| Tecnologia | Utilização | Justificativa | Classificação |
| --- | --- | --- | --- |
| HTML5 | Estrutura | Semântica e acessibilidade | Disciplina |
| CSS3 | Estilização | Base das interfaces | Disciplina |
| Sass | Tokens, mixins e globais | Pré-processamento | Disciplina |
| CSS Modules | Isolamento | Evita colisões | Disciplina |
| BEM | Convenção CSS | Legibilidade | Disciplina |
| JavaScript | Fundamentos e integrações | Linguagem do navegador | Disciplina |
| TypeScript | Aplicação | Contratos e manutenção | Diferencial |
| React | SPA e projetos | Componentização | Disciplina |
| Vue | Analytics | Interoperabilidade | Disciplina |
| Angular | Administração | Ecossistema e arquitetura | Disciplina |
| React Router | Navegação SPA | Rotas no cliente | Disciplina |
| Vite | Desenvolvimento e build | Rápido e extensível | Disciplina |
| webpack | Laboratório e Module Federation | Bundling avançado | Disciplina |
| Redux Toolkit | Estado Flux | Fluxo previsível | Disciplina |
| TanStack Query | Estado remoto | Cache e sincronização | Diferencial |
| React Hook Form | Formulários | Controle e validação | Diferencial |
| Zod | Validação | Contratos em execução | Diferencial |
| single-spa | Laboratório MFE | Composição | Disciplina |
| Module Federation | Micro front-ends | Carregamento independente | Disciplina |
| pnpm Workspaces | Monorepo | Compartilhamento eficiente | Disciplina |
| Turborepo ou Nx | Orquestração | Cache de tarefas | Diferencial |
| Next.js | Portal e SSR | Renderização híbrida | Disciplina |
| Node.js | API e ferramentas | Ecossistema compartilhado | Diferencial |
| Fastify ou NestJS | API REST | Backend estruturado | Diferencial |
| PostgreSQL | Persistência | Banco relacional | Diferencial |
| Prisma | Acesso ao banco | Migrações e tipagem | Diferencial |
| IndexedDB | Dados offline | Persistência PWA | Disciplina |
| Service Worker | Cache e sincronização | Modo offline | Disciplina |
| Rust | Processamento | Compilação para Wasm | Diferencial |
| WebAssembly | Análise de CSV | Processamento no navegador | Disciplina |
| Vitest | Testes unitários | Integração com Vite | Diferencial |
| Testing Library | Componentes | Foco no usuário | Diferencial |
| Playwright | Ponta a ponta | Fluxos completos | Diferencial |
| Storybook | Documentação visual | Catálogo de componentes | Diferencial |
| Docker | Ambientes | Reprodutibilidade | Diferencial |
| GitHub Actions | CI/CD | Automação | Diferencial |
| OpenAPI | API | Contrato e documentação | Diferencial |
| Sentry | Erros | Observabilidade | Diferencial |
| OpenTelemetry | Rastros e métricas | Monitoramento distribuído | Diferencial |

Cada tecnologia deve ser adicionada somente quando resolver uma necessidade concreta da etapa atual.

---

# 6. Funcionalidades

## 6.1 Essenciais

- [Unidade 1] cadastro, edição, exclusão, listagem, pesquisa e filtros de projetos;
- [Unidade 1] detalhes, integração com GitHub, carregamento e erros;
- [Unidade 2] tarefas, responsáveis, prazos, Kanban e estado global;
- [Unidade 2] temas claro e escuro e design system básico.

## 6.2 Intermediárias

- [Unidade 2] indicadores, comentários, histórico e componentes documentados;
- [Unidade 3] autenticação, perfis de acesso, dashboard e gráficos;
- [Unidade 3] portal público, micro front-ends, carregamento independente, SSR e contratos.

## 6.3 Avançadas

- [Unidade 4] PWA, modo offline e sincronização;
- [Unidade 4] serverless, notificações, CSV, WebAssembly, IA e segurança;
- [Extra] PDF, anexos, webhooks, monitoramento, auditoria e internacionalização.

---

# 7. Desafios extras

## Autenticação

Login, logout, recuperação de senha, renovação de sessão, proteção de rotas, papéis e permissões.

## Dashboard e gráficos

Exibir tarefas por status, atrasos, velocidade, projetos em risco, distribuição por responsável, evolução semanal e previsão de conclusão. Usar barras, linhas, pizza somente com poucas categorias, burndown, distribuição temporal e fluxo cumulativo.

## Exportação e upload

O PDF deve conter resumo executivo, situação, indicadores, atrasos, riscos e marcos. Anexos devem validar tamanho e tipo, mostrar progresso e falhas, permitir remoção e usar URLs temporárias.

## API REST

```text
GET    /projects
POST   /projects
GET    /projects/:id
PATCH  /projects/:id
DELETE /projects/:id

GET    /projects/:id/tasks
POST   /projects/:id/tasks
PATCH  /tasks/:id
DELETE /tasks/:id

POST   /auth/login
POST   /auth/refresh
POST   /projects/:id/members
GET    /projects/:id/metrics
```

## Testes automatizados

- **Unitários:** entidades, casos de uso, reducers, formatadores e validações;
- **Integração:** formulários, hooks, repositórios, stores e APIs simuladas;
- **Ponta a ponta:** login, projetos, tarefas, importação e relatórios.

## Infraestrutura e operação

Criar containers para shell, micro front-ends, API, PostgreSQL e proxy reverso. O pipeline deve executar:

```text
Instalação
  → lint
  → type-check
  → testes unitários
  → testes de integração
  → build
  → análise de segurança
  → testes end-to-end
  → deploy
```

Uma implantação possível na OCI usa aplicações estáticas em Object Storage/CDN ou containers, API em container, PostgreSQL gerenciado ou em container, Oracle Container Registry e GitHub Actions/GitLab CI.

Monitorar erros do navegador, carregamento, APIs, micro front-ends, funções e requisições correlacionadas. Usar Storybook, OpenAPI, TypeDoc, Mermaid e registros de decisões arquiteturais para documentação.

---

# 8. Organização do GitHub

## 8.1 Repositório e branches

Começar com um repositório `nexusflow` e migrar para monorepo na Unidade 3.

```text
main
develop
feature/*
fix/*
refactor/*
docs/*
test/*
chore/*
experiment/*
```

`main` contém versões estáveis; `develop`, a próxima versão; e `experiment/*`, laboratórios que não necessariamente integrarão o produto. Exemplos: `feature/project-list`, `feature/task-kanban`, `experiment/css-in-js` e `experiment/single-spa`.

## 8.2 Conventional Commits

Formato: `tipo(escopo): descrição`.

```text
feat(projects): add project creation form
feat(tasks): implement kanban board
fix(auth): refresh expired access token
refactor(core): extract project repository interface
test(tasks): cover task status transitions
docs(architecture): document module federation decision
chore(ci): add automated build workflow
perf(shell): lazy load analytics remote
```

Tipos: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `perf`, `build`, `ci`, `chore` e `revert`.

## 8.3 Issues e projeto

Toda funcionalidade relevante deve possuir uma issue com contexto, critérios de aceitação, tarefas técnicas e definição de pronto. Exemplo:

```text
Título: Implementar quadro Kanban

Contexto:
Os usuários precisam visualizar tarefas agrupadas por status.

Critérios de aceitação:
- Exibir Backlog, Em andamento, Revisão e Concluído.
- Permitir mover tarefas e persistir o status.
- Exibir erros e funcionar por teclado.

Definition of Done:
- Testes e lint aprovados.
- Documentação atualizada.
- Revisão concluída.
```

O GitHub Projects terá `Backlog`, `Ready`, `In Progress`, `In Review`, `Testing` e `Done`, com prioridade, unidade, estimativa, responsável, tipo e versão.

## 8.4 Marcos

```text
v1.0 — SPA e integração externa
v2.0 — Clean Architecture e Flux
v3.0 — Micro front-ends e SSR
v4.0 — PWA, Serverless, Wasm e IA
v5.0 — Produção e observabilidade
```

## 8.5 Solicitações de integração

Mesmo em trabalho individual, usar pull requests com contexto, solução, alterações, imagens, passos de teste, riscos, checklist e issue relacionada.

---

# 9. README profissional

O `README.md` deverá apresentar o produto de forma concisa e conter as seções abaixo.

## Apresentação

```markdown
# NexusFlow

Plataforma modular para gestão de projetos, tarefas, equipes e indicadores.

O NexusFlow demonstra a evolução de uma SPA até uma arquitetura baseada em
micro front-ends, SSR, PWA, Serverless e WebAssembly.
```

## Conteúdo recomendado

- links para aplicação, Storybook, API e documentação;
- imagem principal do dashboard;
- funcionalidades principais;
- tecnologias agrupadas em front-end, arquitetura, SSR, qualidade, infraestrutura e recursos avançados;
- arquitetura, estrutura, requisitos, instalação e variáveis de ambiente;
- execução local, Docker, testes e build;
- roadmap, imagens e GIFs;
- decisões técnicas, segurança, melhorias, licença e autor.

### Diagrama de arquitetura

```mermaid
flowchart TD
    User[Usuário] --> Shell[Application Shell]
    Shell --> Projects[Projects MFE]
    Shell --> Analytics[Analytics MFE]
    Shell --> Admin[Admin MFE]
    User --> Portal[Public Portal SSR]
    Projects --> API[REST API]
    Analytics --> API
    Admin --> API
    Portal --> API
    API --> DB[(PostgreSQL)]
    API --> Functions[Serverless Functions]
    Projects --> Wasm[WebAssembly Analyzer]
```

### Instalação futura no monorepo

```bash
git clone <URL_DO_REPOSITORIO>
cd nexusflow
pnpm install
cp .env.example .env
pnpm dev
```

Nunca versionar credenciais reais. Variáveis previstas:

```env
VITE_API_URL=http://localhost:3000
DATABASE_URL=postgresql://user:password@localhost:5432/nexusflow
GITHUB_TOKEN=
```

### Testes e build futuros

```bash
pnpm test
pnpm test:integration
pnpm test:e2e
pnpm build
docker compose up --build
```

### Autor

Desenvolvido por Leandro Oliveira, com links para GitHub e LinkedIn a preencher. Distribuído sob a licença MIT.

---

# 10. Evolução do projeto

## Fase inicial — Unidade 1

```text
SPA
├── Projetos
├── Pesquisa
├── Filtros
├── Formulários
└── API externa
```

Foco: funcionamento do produto.

## Segunda fase — Unidade 2

```text
Monólito modular
├── Domain
├── Application
├── Infrastructure
├── Presentation
├── Design System
├── Store Flux
└── Kanban
```

Foco: organização, reutilização e manutenção.

## Terceira fase — Unidade 3

```text
Plataforma distribuída
├── Shell
├── Projects MFE
├── Analytics MFE
├── Admin MFE
├── Shared Packages
└── Public Portal SSR
```

Foco: autonomia, integração e escalabilidade organizacional.

## Quarta fase — Unidade 4

```text
Plataforma avançada
├── PWA
├── Offline
├── Serverless
├── WebAssembly
├── Segurança
├── IA
└── Observabilidade
```

Foco: resiliência, desempenho, experiência e operação.

| Versão | Estado do produto |
| --- | --- |
| 1.0 | Catálogo SPA de projetos |
| 1.1 | Integração com repositórios |
| 2.0 | Projetos e tarefas com arquitetura modular |
| 2.1 | Kanban e estado Flux |
| 2.2 | Design system e otimização |
| 3.0 | Monorepo e micro front-ends |
| 3.1 | Dashboard independente |
| 3.2 | Portal público com SSR |
| 4.0 | PWA e modo offline |
| 4.1 | Funções serverless |
| 4.2 | WebAssembly e importação de dados |
| 4.3 | Segurança e IA |
| 5.0 | Testes, CI/CD, deploy e monitoramento |

---

# 11. Critérios de qualidade

## Qualidade funcional

Fluxos principais testados, erros compreensíveis, carregamentos visíveis, formulários validados, estados vazios, navegação acessível e responsividade.

## Qualidade arquitetural

Domínio independente, abstrações, limites claros, contratos tipados, ausência de ciclos, decisões registradas e baixo acoplamento.

## Qualidade de código

TypeScript estrito, funções pequenas, nomes descritivos, pouca duplicação, lint, formatação, testes e cobertura de regras críticas.

## Qualidade visual

Design consistente, tokens, tipografia e espaçamento definidos, estados de interação, acessibilidade, contraste e responsividade.

## Qualidade operacional

Builds reproduzíveis, variáveis documentadas, Docker, pipeline, logs, monitoramento, rollback e documentação de implantação.

## Indicadores

- cobertura mínima de 80% para domínio e casos de uso;
- zero erro de TypeScript e lint;
- testes ponta a ponta dos fluxos críticos;
- boa acessibilidade e análise regular do bundle;
- ausência de segredos;
- documentação atualizada a cada versão.

---

# 12. Nível de dificuldade e justificativa

## Nível

**Intermediário a avançado**, com progressão controlada. A primeira versão é acessível com React básico; as últimas exigem decisões arquiteturais e integração próximas a ambientes profissionais.

## Por que o NexusFlow

Uma aplicação de filmes ensina listas, filtros, APIs, componentes e rotas, mas torna micro front-ends, serverless, permissões e WebAssembly artificiais. Um e-commerce é comum e desvia esforço para catálogo, pagamento e logística. Uma rede social introduz moderação, mídia, privacidade, feeds e tempo real. Um dashboard isolado tende a ter poucas regras de negócio.

O NexusFlow:

- começa simples e cresce com coerência;
- comporta CRUD, APIs, SPA, Flux e Clean Architecture;
- possui domínios naturais para micro front-ends e monorepo;
- justifica SSR, modo offline, WebAssembly e serverless;
- permite segurança, autorização e observabilidade;
- gera boas demonstrações visuais;
- pode continuar evoluindo após a disciplina;
- representa um produto plausível.

## Recomendação de início

### Sprint 1

- configurar React, TypeScript e Vite;
- criar layout e entidades `Project` e `Task`;
- implementar repositórios em memória ou `localStorage`;
- criar listagem e formulário de projetos.

### Sprint 2

- integrar GitHub;
- criar tarefas e filtros;
- configurar rotas e tratamento de erros.

### Sprint 3

- reorganizar em Clean Architecture;
- adicionar estado Flux e Kanban;
- aplicar a arquitetura CSS;
- escrever os primeiros testes.

Ao final das três sprints, a meta é obter o **NexusFlow 2.0**, uma base funcional e arquiteturalmente preparada para a Unidade 3.
