# Aura - Frontend (Next.js)

Este repositório contém o frontend do **Projeto Aura**, uma plataforma SaaS focada na gestão e agendamento para profissionais e salões de beleza. A aplicação é construída com Next.js (React) e estilizada com Tailwind CSS.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js (versão 18.x ou superior recomendado)
- Gerenciador de pacotes (npm, yarn, pnpm ou bun)

### Instalação e Inicialização

1. **Instalar Dependências:**
   Instale os pacotes necessários na raiz deste diretório:
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

2. **Configurar Variáveis de Ambiente:**
   Crie um arquivo `.env.local` na raiz do diretório frontend e configure a URL do backend:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

3. **Iniciar o Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

4. **Acessar a Aplicação:**
   Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

---

## 🏗️ Diretrizes de Desenvolvimento e Arquitetura

O frontend do Aura é dividido em duas grandes frentes de experiência do usuário:
1. **Painel de Gestão (SaaS):** Área logada da profissional/dono do salão, contendo controle de agenda, equipe, serviços, estoque e relatórios.
2. **Portal de Agendamento (White-label/Público):** Interface pública que o cliente final acessa para agendar um serviço.

Para manter a base de código organizada e escalável, siga as seguintes diretrizes:

### 1. Estrutura de Pastas (App Router do Next.js)
A estrutura segue o padrão do Next.js App Router dentro do diretório `src`:
- `/src/app`: Define as páginas e rotas do sistema.
  - `/src/app/(dashboard)`: Grupo de rotas privadas do painel de administração (ex: `/dashboard/agenda`, `/dashboard/servicos`).
  - `/src/app/(portal)`: Rotas públicas de agendamento (ex: `/portal/[slug-salao]`).
- `/src/components`: Componentes reutilizáveis (botões, modais, cards, tabelas).
  - Divida em subpastas por contexto (ex: `/ui` para componentes básicos tipo botões e `/dashboard` ou `/portal` para componentes específicos).
- `/src/hooks`: Custom hooks React para gerenciar estado global ou requisições complexas (ex: `useAuth`, `useBooking`).
- `/src/services`: Camada de comunicação com a API (ex: arquivos Axios/Fetch mapeando os endpoints do backend).
- `/src/utils`: Funções utilitárias (formatação de datas, moeda, validações).

### 2. Autenticação Segura (JWT & HttpOnly Cookies)
- A comunicação com o backend usa autenticação JWT.
- **Armazenamento de Tokens:** Para proteção contra ataques XSS, os tokens JWT (especialmente o `refresh_token`) devem ser armazenados de preferência em **HttpOnly Cookies** gerenciados pelo backend ou via Next.js API Routes (Route Handlers) atuando como um BFF (Backend For Frontend) proxy.
- O token de acesso (`access_token`) pode ser mantido em memória ou cookies de sessão rápidos para anexar no header `Authorization: Bearer <token>` das chamadas do cliente.

### 3. Renderização Inteligente (SSR vs SSG vs CSR)
- **Portal de Agendamento (Público):** Deve usar **Static Site Generation (SSG)** ou **Server-Side Rendering (SSR)** (com ISR - Incremental Static Regeneration) para carregar instantaneamente, otimizar SEO e garantir uma excelente experiência no celular.
- **Painel de Gestão (SaaS):** Pode ser renderizado principalmente no lado do cliente (**CSR**), pois é uma área protegida por login onde o SEO não é relevante.

### 4. Estilização e Responsividade
- O layout utiliza **Tailwind CSS**.
- **Mobile First:** A maioria dos clientes finais realiza agendamentos pelo celular. Garanta que todo o portal público seja 100% responsivo e com tamanho de toque adequado.
- **Acessibilidade:** Utilize elementos semânticos do HTML5 e siga padrões de acessibilidade (como contraste de cores e navegação por teclado nos modais).
- **Estética:** Siga um padrão visual limpo, com transições suaves e micro-interações que passem uma sensação de fluidez e qualidade premium.

---

## 📦 Builds de Produção

Para gerar e validar a build otimizada de produção do Next.js localmente:

```bash
npm run build
npm run start
```
