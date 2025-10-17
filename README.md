 # ExploreMundo

 Pequena SPA (Single Page Application) construída com React e Vite — projeto de avaliação (frontend).

 Este README é objetivo e destinado a visitantes que queiram executar ou avaliar o projeto.

 ## Rápido (o essencial)

 - Instalar dependências e iniciar:

 ```bash
 npm install
 npm run dev
 ```

 - Abrir no browser: http://localhost:5173

 ## Funcionalidades

 - Navegação cliente-side com `react-router-dom` (Home, Sobre, Contact, 404)
 - Componentes reutilizáveis: `Card`, `Navbar`, `Footer`
 - Formulário de contacto com validação simples e feedback
 - Estilos em `src/App.css` (responsivo)

 ## Estrutura básica

 ```
 src/
 ├─ components/
 ├─ assets/
 ├─ App.jsx
 ├─ App.css
 ├─ main.jsx
 └─ Home.jsx, Sobre.jsx, Contact.jsx, 404.jsx
 ```

 ## Scripts

 - `npm run dev` — desenvolvimento
 - `npm run build` — build de produção
 - `npm run preview` — ver build localmente

 ## Dependências principais

 - react, react-dom, react-router-dom, react-icons, vite

 ## Nota

 Projeto criado como um teste de avaliação. Se precisares de badges, instruções de deploy ou imagens de demonstração, posso adicionar.

 ---

 Obrigado por verificar o projeto.
## ExploreMundo — Projeto de Avaliação (React + Vite)

Obrigado por verificar este projeto! Abaixo está tudo o que precisas de saber para avaliar e executar a aplicação localmente.

Resumo rápido:
- Projeto: ExploreMundo — site demo de agência de viagens
- Objetivo: Teste de avaliação (frontend)
- Tipo: SPA (React + Vite) com navegação via React Router

---

## O que ver primeiro (para avaliadores)

1. Acede à Home e navega pelas páginas: Home → Sobre → Contact. Verifica que a navegação ocorre sem recarregar a página.
2. Abre o formulário de Contact e testa validações:
   - Nome e Email são obrigatórios
   - Email deve conter `@`
   - Mensagem precisa ter pelo menos 10 caracteres
   - Ao submeter com sucesso, o formulário mostra feedback e limpa após ~1s
3. Testa a página 404 acedendo a uma rota inexistente (ex.: `/rota-inexistente`) e confirma o design engraçado/limpo.
4. Redimensiona a janela (desktop → tablet → mobile) e confirma que o layout é responsivo.

---

## Como executar localmente

Clone e instala dependências:

```bash
git clone <URL-DO-REPO>
cd ExploreMundo
npm install
```

Inicia o servidor de desenvolvimento:

```bash
npm run dev
```

Abre o browser em `http://localhost:5173` (ou a porta indicada pelo Vite).

---

## Checklist de avaliação (rápido)

Use esta lista como referência ao avaliar o trabalho:

- [ ] Navegação entre páginas via React Router (sem reload)
- [ ] Formulário contact controlado com validação e feedback
- [ ] Layout responsivo (breakpoints principais testados)
- [ ] Reutilização de componentes (Card, Navbar, Footer)
- [ ] Uso de ícones SVG (`react-icons`) e assets corretamente
- [ ] Código organizado e legível (componentes separados)

Notas adicionais para o avaliador:
- O CSS principal está em `src/App.css` e contém as regras de estilo e animações.

---

## Estrutura do projeto (resumo)

```
ExploreMundo/
├─ public/                 # static assets
├─ src/
│  ├─ assets/              # imagens e recursos
│  ├─ components/          # componentes reutilizáveis (Card, Navbar, Footer...)
│  ├─ App.css              # estilos principais consolidados
│  ├─ App.jsx              # configuração de rotas e layout
│  ├─ main.jsx             # entrypoint
│  ├─ Home.jsx, Sobre.jsx, Contact.jsx, 404.jsx
├─ index.html
├─ package.json
└─ README.md
```

---

## Dependências principais

- `react` / `react-dom`
- `react-router-dom` (v6)
- `react-icons`

Confere `package.json` para as versões exatas.

