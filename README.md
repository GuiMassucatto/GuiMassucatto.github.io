# 🎮 Meu Portfólio: Pokédex

> *"Esse meu jeito de viver, ninguém nunca foi igual!"*

Bem-vindo ao meu portfólio! Um espaço onde tecnologia, criatividade e uma das minhas maiores paixões (Pokémon) se encontram.

Este projeto nasceu da vontade de construir algo além de um portfólio tradicional. Queria apresentar minha trajetória, meus projetos, experiências e conhecimentos de uma maneira que também representasse um pouco de quem sou.

A inspiração veio diretamente do universo Pokémon: a Pokédex, os treinadores, as insígnias e toda a atmosfera de exploração e descoberta que acompanha a franquia. O resultado é um portfólio interativo que transforma minha apresentação profissional em uma pequena aventura.

🌐 **Acesse:** [guimassucatto.github.io](https://guimassucatto.github.io)

![Página inicial do portfólio, com a Projédex aberta mostrando a lista de projetos](docs/tela-inicial.png)

---

## ✨ Sobre o projeto

A estética de uma Pokédex é o elemento central da interface. Em vez de uma página convencional, a proposta é organizar minha trajetória como uma jornada de treinador. Cada seção representa uma parte dela:

- **Projetos:** trabalhos de desenvolvimento apresentados como registros da Projédex, com tipos, stats e descrição.
- **Experiências:** minha trajetória profissional.
- **Cursos:** certificados e conhecimentos conquistados, como insígnias de ginásio.
- **Prêmios:** meu hall da fama, com medalhas penduradas em fitas.
- **Sobre:** um cartão de treinador que vira, com formação e stack no verso.
- **Contato:** formas de falar comigo.

A proposta visual equilibra referências nostálgicas aos jogos com uma interface organizada, responsiva e adequada a um portfólio profissional.

### Recursos

- Projédex que abre ao clicar, com navegação por teclado (↑ ↓ para trocar de projeto, Esc para fechar).
- Filtro de projetos por tecnologia.
- Efeitos sonoros opcionais, desligados por padrão.
- Leitura em voz alta da descrição de cada projeto, usando a Web Speech API do navegador.
- Cartão de treinador interativo, com informações no verso e insígnias que representam os cursos realizados.
- Hall da fama com medalhas que balançam.
- Layout responsivo, com ajustes específicos para celular.
- Acessibilidade: foco visível, conteúdo escondido fora do alcance do teclado e respeito à preferência de reduzir animações.

## ❤️ Uma homenagem a Pokémon

Pokémon faz parte da minha história e é uma das franquias que mais admiro.

Mais do que uma referência estética, a ideia de jornada presente na franquia tem uma relação especial com a forma como enxergo meu desenvolvimento: aprender, explorar possibilidades, enfrentar desafios e evoluir constantemente.

Por isso escolhi a Pokédex como conceito. Ela representa curiosidade, descoberta e conhecimento, características que também fazem parte da minha relação com a tecnologia.

A frase de abertura não está ali por acaso: é uma referência à abertura brasileira de Pokémon e uma forma de trazer essa paixão para a identidade do projeto.

> Pokémon e seus elementos relacionados são propriedades de seus respectivos titulares. Este é um projeto pessoal, sem fins lucrativos e sem vínculo oficial com a franquia. As referências visuais são utilizadas como homenagem, e os ícones e ilustrações do portfólio são de minha autoria.

## 🔍 Easter egg: o registro secreto nº 151

<details>
<summary>⚠️ Contém spoiler. Clique para revelar.</summary>

<br>

Uma Pokédex não estaria completa sem alguns segredos!

No canto superior esquerdo da Projédex existe um pequeno LED de status. Ao clicar nele **três vezes seguidas**, uma entrada secreta é desbloqueada:

**Nº 151 · DEV SECRET**

- **Tipo:** Curiosidade / Easter Egg
- **Café:** 100%
- **Vontade de codar:** 100%

E uma mensagem para quem encontrou o segredo:

> "Se chegou até aqui clicando nos LEDs, é sinal de que valoriza atenção aos detalhes: exatamente o que eu tento colocar em cada linha de código."

É uma pequena brincadeira, mas também representa algo importante para mim: gosto de colocar personalidade nos projetos e acredito que os pequenos detalhes fazem diferença na experiência de quem os usa.

![Entrada secreta nº 151 (DEV SECRET) aberta na Projédex](docs/easter-egg.png)

</details>

## 🛠️ Tecnologias utilizadas

- **Astro 5:** geração das páginas estáticas e organização em componentes.
- **TypeScript:** tipagem do conteúdo e dos scripts de interação.
- **CSS:** estilos, animações e responsividade, sem framework.
- **JavaScript:** interações da Projédex, do cartão e dos efeitos de som e voz.
- **GitHub Actions e GitHub Pages:** build e publicação automáticos.

Todo o texto do site (projetos, experiências, cursos, prêmios, formação e links) fica centralizado em `src/conteudo.ts`.

## 🚀 Executando localmente

### Pré-requisitos

- Node.js 22 ou mais recente (inclui o npm)
- Git

### Instalação

```bash
git clone https://github.com/GuiMassucatto/GuiMassucatto.github.io.git
cd GuiMassucatto.github.io
npm install
npm run dev
```

O Astro mostra no terminal o endereço local (normalmente `http://localhost:4321`).

### Comandos

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento. |
| `npm run build` | Gera a versão de produção na pasta `dist`. |
| `npm run preview` | Permite visualizar localmente a versão compilada. |

## 📦 Deploy

O site é hospedado no **GitHub Pages** e publicado automaticamente pelo GitHub Actions: a cada push na branch principal, o workflow faz o build do Astro e publica os arquivos gerados.

O workflow usa `withastro/action@v3` e `actions/deploy-pages@v4`. Para funcionar, o repositório precisa estar com **Settings → Pages → Source** definido como **GitHub Actions**.

## 📁 Estrutura do projeto

```text
.
├── .github/workflows/
│   └── deploy.yml            Build e publicação no GitHub Pages
├── docs/
│   └── tela-inicial.png      Captura da página inicial (usada no README)
│   └── easter-egg.png        Captura da entrada secreta (usada no README)
├── public/
│   ├── images/
│   │   ├── cursos/           Imagens dos certificados e cursos
│   │   ├── perfil/           Foto de rosto e currículo
│   │   ├── premios/          Imagens dos prêmios
│   │   └── projetos/         Ícones e prints dos projetos
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   └── Pokedex.astro     A Projédex (lista, filtros, voz, easter egg)
│   ├── layouts/
│   │   └── Base.astro        Metatags, fontes e estrutura da página
│   ├── pages/
│   │   └── index.astro       Página inicial com todas as seções
│   ├── styles/
│   │   └── global.css        Estilos globais
│   └── conteudo.ts           Todo o conteúdo do site
├── astro.config.mjs
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

## 👨‍💻 Sobre mim

Sou estudante de Análise e Desenvolvimento de Sistemas na Universidade Estadual de Campinas (UNICAMP), com formação técnica em Desenvolvimento de Sistemas pelo SENAI.

Tenho interesse principalmente em desenvolvimento back-end, mas gosto de explorar diferentes tecnologias, construir soluções e aprender coisas novas durante o processo.

Acredito que desenvolver software vai muito além de escrever código: envolve criatividade, resolução de problemas, colaboração e vontade de evoluir. Este portfólio é um reflexo dessa jornada.

## 📬 Contato

- **Portfólio:** [guimassucatto.github.io](https://guimassucatto.github.io)
- **GitHub:** [GuiMassucatto](https://github.com/GuiMassucatto)
- **LinkedIn:** [Guilherme Stafocher Massucatto](https://www.linkedin.com/in/guilherme-stafocher-massucatto-10ab16376)

---

<p align="center">
  Feito com ❤️, código e um pouco de nostalgia Pokémon.
</p>
