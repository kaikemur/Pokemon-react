# Pokémon React

Uma aplicação React simples que exibe cards de Pokémon com nome, tipo e imagem.

## Funcionalidades

- Exibição de cards de Pokémon com informações como nome, tipo e imagem
- Componentização com React (componente `Card`)
- Estilização com CSS Modules

## Tecnologias utilizadas

- **React** 19
- **Vite** 8 (bundler e dev server)
- **CSS Modules** (estilização por componente)
- **ESLint** (padronização de código)

## Como executar o projeto

```bash
# Acesse a pasta do projeto
cd aula-8

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O servidor será iniciado em `http://localhost:5173`.

## Estrutura do projeto

```
aula-8/
├── public/
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Card.jsx
│   │   └── Card.module.css
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Licença

Este projeto é open source e está disponível sob a licença MIT.