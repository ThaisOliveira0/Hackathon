# Libera.ai — Área do cliente e do analista

Interface responsiva da Libera.ai com experiências de cliente e analista, inspirada na identidade visual azul das referências do projeto.

Os formulários e ações são protótipos visuais: aceitam dados localmente para demonstrar os fluxos, mas ainda não autenticam nem armazenam contas. Os dados das solicitações e auditoria são fictícios.

## Desenvolvimento

```sh
npm install
npm run dev
```

O Vite exibe a URL local ao iniciar (normalmente `http://localhost:5173`). As telas podem ser acessadas diretamente:

- `/login` — entrar
- `/register` — criar conta
- `/dashboard` — painel de demonstração
- `/products` — produtos de crédito
- `/simulator` — simulador de crédito
- `/application` — etapas da solicitação
- `/requests` — histórico de solicitações
- `/requests/00123` — detalhes de uma solicitação
- `/profile` — dados cadastrais e contato
- `/analyst` — dashboard administrativo
- `/analyst/requests` — gestão e filtros de solicitações
- `/analyst/requests/00124` — análise de uma solicitação
- `/analyst/requests/00124/proposal` — cadastro de proposta
- `/analyst/audit` — histórico e auditoria
- `/analyst/profile` — perfil de demonstração do analista

Na tela de login, use `analista@libera.ai` para abrir a área de analista. Qualquer outro e-mail abre a área de cliente; `cliente@libera.ai` usa um nome de demonstração. As senhas são apenas campos de formulário e não são verificadas.

## Verificação

```sh
npm run lint
npm run build
```

## Organização

- `src/components/`: componentes reutilizáveis de navegação, status, solicitações e atualizações.
- `src/components/AuthPage.jsx`: telas de login e cadastro.
- `src/components/Dashboard.jsx`: painel da área do cliente.
- `src/components/ClientPages.jsx`: produtos, simulador, formulário de solicitação e histórico.
- `src/components/ClientLayout.jsx`: layout compartilhado da área autenticada.
- `src/components/AnalystLayout.jsx` e `src/components/AnalystPages.jsx`: navegação e páginas da área de analista.
- `src/data/analyst.js`: solicitações e eventos de auditoria fictícios.
- `src/data/dashboard.js`: dados de demonstração exibidos no dashboard.
- `src/auth.css`, `src/App.css`, `src/client-pages.css` e `src/analyst.css`: estilos responsivos das telas.
- `public/logoTexto.png` e `public/logo.png`: marca completa e ícone oficiais.
