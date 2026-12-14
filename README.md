# Restaurante São Gregório

Pequeno site com três páginas sobre o Restaurante São Gregório, em Braga, desenvolvido com
Git para o controlo de versões e publicado com o GitHub.

**Site publicado:** https://bragaipca27.github.io/restaurante-sao-gregorio/

> Projeto académico. Este não é o site oficial do restaurante. A informação (morada, telefone,
> horário e pratos) foi recolhida da página pública do restaurante no Tripadvisor em dezembro
> de 2026.

## Páginas

| Página | Ficheiro | Conteúdo |
| --- | --- | --- |
| Início | `index.html` | Apresentação, destaques e estado aberto/fechado em tempo real |
| Ementa | `ementa.html` | Pratos da casa, pratos por encomenda e sobremesa |
| Contactos | `contactos.html` | Morada, telefone, mapa e horário semanal |

## Tecnologias

- [React](https://react.dev) com TypeScript
- [Vite](https://vite.dev), configurado com uma entrada por página
- [Astryx](https://astryx.atmeta.com), sistema de design com os componentes da interface
- GitHub Actions e GitHub Pages para a publicação

## Estrutura

```
index.html, ementa.html, contactos.html   uma página HTML por página do site
src/dados.ts                              informação do restaurante e horário
src/componentes/Pagina.tsx                cabeçalho, navegação e rodapé comuns
src/componentes/EstadoAgora.tsx           indicação de aberto/fechado
src/paginas/                              conteúdo de cada página
.github/workflows/publicar.yml            publicação no GitHub Pages
```

## Executar localmente

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # gera o site final na pasta dist
```

## Publicação

Cada `git push` para o ramo `main` executa o workflow `publicar.yml`, que constrói o site e o
publica no GitHub Pages.
