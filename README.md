# Currículo Web — ZG-Hero Project (K4-T6)

Página web interativa com o currículo profissional de **Michel Lavanere Sampaio**, desenvolvida com **HTML5 semântico, CSS3 puro (sem frameworks) e JavaScript vanilla**, publicada via **GitHub Pages**.

- **Currículo Online (GitHub Pages):** [devlavanere.github.io/curriculo-web](https://devlavanere.github.io/curriculo-web/) 
- **Portfólio Pessoal:** [devlavanere.github.io/sobre-mim](https://devlavanere.github.io/sobre-mim/)
- **Currículo Lattes:** [lattes.cnpq.br/2344083474390520](https://lattes.cnpq.br/2344083474390520)

---

## Sobre a Solução

O projeto atende aos requisitos do desafio **K4-T6** do **ZG-Hero Project**, unindo design limpo, responsividade e foco em leitura rápida por recrutadores — tanto no navegador quanto em versão impressa/PDF.

### Decisões Técnicas

- **HTML5 Semântico:** Estrutura organizada com `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>` e `<footer>`, favorecendo acessibilidade, leitores de tela e SEO.
- **CSS3 Puro (Sem Frameworks):**
  - Layout responsivo construído com **CSS Grid** e **Flexbox**.
  - Sistema de temas baseado em **CSS Custom Properties (`:root`)**, com modo escuro (*Dark Blue*) como padrão e modo claro opcional.
  - Regras dedicadas em **`@media print`** que ocultam a barra de navegação e filtros, ajustam contraste e evitam quebras de página no meio dos cards ao exportar para PDF.
- **Ícones Vetoriais (Font Awesome 6):** Substituição de emojis por ícones vetoriais via CDN com `aria-hidden="true"`, garantindo consistência visual entre sistemas operacionais e manutenção simples apenas por classes CSS.
- **JavaScript Vanilla (`script.js`):**
  - Alternância entre tema escuro e claro com persistência no `localStorage` (`resume-theme`) e troca dinâmica dos ícones (`fa-sun` / `fa-moon`).
  - Filtro interativo de projetos por área (*Todos*, *IA & Agentes*, *Full-Stack & Backend*, *Embarcados & Hardware*).
  - Exportação direta para PDF utilizando `window.print()`.

---

## Estrutura de Seções

1. **Cabeçalho e Contatos:** Apresentação, localização, e-mail, telefone e links diretos (Portfólio, GitHub, LinkedIn e Lattes).
2. **Resumo Profissional:** Visão consolidada da atuação em Engenharia de Software, Inteligência Artificial (Agentes, SDD, MCP e Visão Computacional) e Hardware/Embarcados.
3. **Competências Técnicas:** Agrupadas por trilha com destaque para IA & Agentes, Backend/Arquitetura Limpa, Frontend, Dados/Cloud/DevSecOps e Hardware/FPGA.
4. **Projetos em Destaque:** Projetos públicos com links para os repositórios e filtro por categoria.
5. **Produção Técnica & Pesquisa:** Relatório de pesquisa em Visão Computacional em FPGA (Transformada de Hough).
6. **Formação Acadêmica, Residências & Especializações:** Linha do tempo incluindo IFPB, Acelera ZG, Microeletrônica (PADIS/iRede), Hackers do Bem (RNP/MCTI), Residências em FPGA e Embarcados (IFMA), Oracle Next Education e FAP.
7. **Certificados & Cursos Complementares:** Certificações Huawei ICT Academy (HCIA-AI V4.0, Cloud Service e openEuler) e cursos Udemy com links de validação.

---

## Estrutura de Arquivos

```text
curriculo-web/
├── index.html   # Estrutura semântica do currículo e integração Font Awesome
├── style.css    # Estilização responsiva, temas (Dark/Light) e @media print
├── script.js    # Controle de tema (localStorage), filtros e impressão PDF
└── README.md    # Documentação do projeto e decisões técnicas

```

***Autor: Michel Lavanere Sampaio***