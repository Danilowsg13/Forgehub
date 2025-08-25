# DWFORGE Website

Um site único, moderno e responsivo para a marca DWFORGE com duas sub-marcas distintas: DWGAMES (jogos pixel art) e DWSTUDIO (projetos criativos).

## 🎯 Visão Geral

O site DWFORGE serve como hub central para duas sub-marcas com identidades visuais completamente diferentes:

- **DWFORGE (Home)**: Design moderno e profissional como ponto central unificador
- **DWGAMES**: Interface retrô em estilo pixel art 8-bit/16-bit para jogos
- **DWSTUDIO**: Design minimalista e elegante para projetos criativos

## 🚀 Características

### Página Inicial (DWFORGE)
- Design moderno e responsivo
- Navegação intuitiva para as sub-marcas
- Animações suaves e efeitos visuais
- Seções: Hero, Sobre, Marcas, Contato

### Área DWGAMES
- Interface completa em estilo pixel art
- Efeitos retrô (scanlines, glitch, etc.)
- Seções de jogos com previews animados
- Comunidade e notícias
- Formulário de contato temático

### Área DWSTUDIO
- Design minimalista e elegante
- Portfólio filtrado por categorias
- Galeria de projetos criativos
- Seções de serviços e preços
- Formulário de proposta profissional

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilos modernos com Flexbox e Grid
- **JavaScript**: Interatividade e animações
- **Google Fonts**: Tipografia profissional
- **Formspree**: Integração de formulários

## 📁 Estrutura do Projeto

```
dwforge-website/
├── index.html              # Página inicial DWFORGE
├── dwgames.html            # Área DWGAMES
├── dwstudio.html           # Área DWSTUDIO
├── css/
│   ├── main.css            # Estilos globais
│   ├── home.css            # Estilos da página inicial
│   ├── dwgames.css         # Estilos da área DWGAMES
│   └── dwstudio.css        # Estilos da área DWSTUDIO
├── js/
│   ├── main.js             # JavaScript global
│   ├── home.js             # JavaScript da página inicial
│   ├── dwgames.js          # JavaScript da área DWGAMES
│   └── dwstudio.js         # JavaScript da área DWSTUDIO
├── assets/
│   ├── dwgames/            # Assets pixel art
│   └── dwstudio/           # Assets minimalistas
├── images/                 # Imagens gerais
├── DESIGN_PLAN.md          # Plano de design detalhado
└── README.md               # Este arquivo
```

## 🎨 Paletas de Cores

### DWFORGE (Home)
- Primária: #2C3E50 (Azul escuro)
- Secundária: #3498DB (Azul moderno)
- Accent: #E74C3C (Vermelho vibrante)
- Neutro: #ECF0F1 (Cinza claro)

### DWGAMES (Pixel Art)
- Primária: #1A1A2E (Azul escuro retrô)
- Accent: #00FF41 (Verde terminal)
- Highlight: #E94560 (Rosa neon)
- Background: #0D1117 (Preto suave)

### DWSTUDIO (Minimalista)
- Primária: #FFFFFF (Branco puro)
- Secundária: #F8F9FA (Cinza claro)
- Accent: #007BFF (Azul elegante)
- Dark: #212529 (Preto suave)

## ⚙️ Configuração

### 1. Configuração dos Formulários (Formspree)

Para ativar os formulários de contato:

1. Acesse [Formspree.io](https://formspree.io)
2. Crie uma conta gratuita
3. Crie um novo formulário para cada página
4. Substitua `YOUR_FORM_ID` nos arquivos HTML pelos IDs reais:

**index.html** (linha 234):
```html
<form class="contact-form" action="https://formspree.io/f/SEU_ID_AQUI" method="POST">
```

**dwgames.html** (linha 387):
```html
<form class="dwgames-form" action="https://formspree.io/f/SEU_ID_AQUI" method="POST">
```

**dwstudio.html** (linha 512):
```html
<form class="dwstudio-form" action="https://formspree.io/f/SEU_ID_AQUI" method="POST">
```

### 2. Hospedagem

O site é compatível com:
- **GitHub Pages**: Faça upload dos arquivos para um repositório
- **Netlify**: Arraste a pasta para o painel do Netlify
- **Vercel**: Conecte o repositório GitHub
- **Servidor tradicional**: Faça upload via FTP

### 3. SEO Básico

O site já inclui:
- Meta tags otimizadas
- Open Graph para redes sociais
- Estrutura semântica HTML5
- URLs amigáveis
- Sitemap recomendado (criar manualmente)

## 🎮 Funcionalidades Especiais

### DWGAMES
- Efeito scanlines animado
- Glitch effects no título
- Animações pixel art
- Sons retrô (Web Audio API)
- Easter egg: Konami Code
- Partículas flutuantes

### DWSTUDIO
- Filtro de portfólio dinâmico
- Animações suaves de entrada
- Efeitos parallax
- Validação de formulário em tempo real
- Modais de projetos
- Efeito confetti na submissão

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: até 767px

## 🔧 Personalização

### Cores
Edite as variáveis CSS em cada arquivo de estilo para alterar as paletas de cores.

### Conteúdo
- Textos: Edite diretamente nos arquivos HTML
- Imagens: Substitua os arquivos na pasta `assets/`
- Projetos: Adicione novos itens no portfólio do DWSTUDIO

### Animações
As animações podem ser desabilitadas adicionando:
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

## 🚀 Deploy

### GitHub Pages
1. Faça upload dos arquivos para um repositório
2. Vá em Settings > Pages
3. Selecione a branch main
4. O site estará disponível em `username.github.io/repository-name`

### Netlify
1. Arraste a pasta do projeto para [netlify.com/drop](https://app.netlify.com/drop)
2. O site será publicado automaticamente
3. Configure um domínio personalizado se desejar

## 📞 Suporte

Para dúvidas ou suporte:
- Email: contato@dwforge.com
- Discord: DWFORGE Community
- GitHub Issues: Para bugs e melhorias

## 📄 Licença

Este projeto foi desenvolvido para a DWFORGE. Todos os direitos reservados.

---

**Desenvolvido com ❤️ pela equipe DWFORGE**

