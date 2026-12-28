# Vinícius Oliveira Advocacia

Site estático (Vite, GSAP, Lenis). Marca, cores e textos seguem o Instagram [@oliveiravinicius.adv](https://www.instagram.com/oliveiravinicius.adv/).

```
npm install
npm run dev      # ver no computador
npm run build    # gera a pasta dist/, pronta para a hospedagem
```

## Onde mexer

- **WhatsApp**: `src/contatos.js`. Preencha `WHATSAPP` e os botões e a ficha passam do Instagram para o WhatsApp.
- **Textos**: um arquivo por seção em `src/sections/`.
- **Perguntas do "Você sabia?"**: `src/sections/duvidas.html`, uma por post, com a lei e o link.
- **Cores**: `src/styles/tokens.css`.

## Pôr a foto do advogado

- **Hero**: retrato de frente, da cabeça ao quadril, sem fundo, 1024 × 1536, em `public/img/advogado.webp`. Troque o `src` do `.hero__retrato` em `hero.html` e o `preload` do `index.html`; em `hero.css`, ajuste `aspect-ratio` de `.hero__figura` para `1024 / 1536` e, no computador, `--f-alt: 500`, `--f-desce: 0`, `--f-foco: 0.69`.
- **Card**: foto deitada (3:2), com a pessoa no terço direito, no lugar de `justica.webp` em `advogado.html` (três vezes).
