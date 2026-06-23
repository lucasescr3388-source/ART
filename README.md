# 🎨 ArtLog — Diário de Produção Artística

PWA para monitorar suas horas de desenho e pintura.

## Funcionalidades

- **Projetos** — Criar, editar, excluir, marcar como concluído
- **Cronômetro** — Iniciar, pausar, encerrar sessão com registro automático
- **Histórico** — Data, horário início/fim, duração por sessão
- **Estatísticas** — Tempo total, sessões, dias ativos, média por sessão
- **Dashboard** — Visão geral + gráfico semanal + últimas sessões
- **Backup** — Exportar/importar JSON
- **Tema claro/escuro**
- **PWA** — Funciona offline, instalável no celular

---

## 🚀 Rodar localmente

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/artlog.git
cd artlog

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

Acesse: **http://localhost:3000**

---

## 🌐 Deploy no GitHub Pages (automático)

### Opção 1 — GitHub Actions (recomendado)

1. Faça upload do projeto para um repositório no GitHub
2. Vá em **Settings → Pages → Source → GitHub Actions**
3. Toda vez que você fizer `git push` para a branch `main`, o deploy acontece automaticamente
4. Seu site ficará em: `https://SEU_USUARIO.github.io/artlog`

```bash
# Comandos para subir pela primeira vez:
git init
git add .
git commit -m "feat: ArtLog PWA inicial"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/artlog.git
git push -u origin main
```

### Opção 2 — Deploy manual com gh-pages

```bash
# 1. Instale o gh-pages (já está no package.json)
npm install

# 2. Faça o deploy
npm run deploy
```

> **Atenção:** Antes do deploy, abra `package.json` e altere `"homepage"` para:
> ```json
> "homepage": "https://SEU_USUARIO.github.io/artlog"
> ```

---

## 📱 Instalar como app no celular

1. Abra o link do GitHub Pages no Chrome (Android) ou Safari (iOS)
2. Android: toque em **"Adicionar à tela inicial"** no menu do Chrome
3. iOS: toque em **Compartilhar → Adicionar à Tela de Início**

---

## 🗂 Estrutura do projeto

```
artlog/
├── public/
│   ├── index.html
│   ├── manifest.json       ← Config PWA
│   ├── sw.js               ← Service Worker (offline)
│   ├── icon-192.png        ← Ícone PWA (adicionar manualmente)
│   └── icon-512.png        ← Ícone PWA (adicionar manualmente)
├── src/
│   ├── context/
│   │   ├── DataContext.js  ← Estado global + localStorage
│   │   └── ThemeContext.js ← Tema claro/escuro
│   ├── hooks/
│   │   └── useTimer.js     ← Lógica do cronômetro
│   ├── components/
│   │   ├── Modal.js
│   │   ├── Toast.js
│   │   ├── ProjectForm.js
│   │   └── TimerDisplay.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── Projects.js
│   │   ├── Timer.js
│   │   ├── ProjectDetail.js
│   │   └── Settings.js
│   ├── utils/
│   │   └── format.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .github/
│   └── workflows/
│       └── deploy.yml      ← Auto-deploy GitHub Actions
└── package.json
```

---

## 🎨 Ícones PWA

Os arquivos `icon-192.png` e `icon-512.png` precisam ser adicionados manualmente em `/public`.

Opções para gerar:
- [favicon.io](https://favicon.io/) — gera PNG a partir de emoji
- [realfavicongenerator.net](https://realfavicongenerator.net/)
- Ou use qualquer imagem 512×512px renomeada

---

## 📦 Tecnologias

- React 18
- CSS puro (variáveis CSS, sem framework)
- PWA (manifest + Service Worker)
- localStorage para persistência offline
- lucide-react para ícones
- GitHub Actions para CI/CD
