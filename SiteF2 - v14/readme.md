Moriá Usinagem - Institucional Website
Repositório do site institucional da Moriá Usinagem, uma empresa especializada em usinagem CNC de precisão, fresamento e produção em série, localizada em São Caetano do Sul, ABC Paulista.
O projeto foi desenvolvido para oferecer uma presença digital moderna, rápida e otimizada, focada em conversão de orçamentos industriais.
🌐 Site em produção: moriausinagem.com.br
🛠 Tecnologias Utilizadas
HTML5 Semântico: Estruturação otimizada para acessibilidade e SEO.
CSS3 (Custom Properties & Grid/Flexbox): Estilização responsiva com arquitetura baseada em variáveis (global.css) e arquivos específicos por página (home.css, servicos.css, contato.css). Design system Premium Industrial (Tema Claro).
Vanilla JavaScript: Interatividade sem dependências externas (menus responsivos, animações scroll reveal, galerias de imagens, máscaras de formulário e drag-and-drop de arquivos).
⚙️ Funcionalidades e Diferenciais Técnicos
Performance e UI/UX: Animações de entrada suaves (Scroll Reveal), galerias de imagens deslizantes touch-friendly e fundos dinâmicos simulando processos industriais com CSS puro.
Formulário de Orçamento Avançado: Sistema de contato configurado via FormSubmit, permitindo envio múltiplo de arquivos (DWG, PDF, STEP) com área de drag-and-drop, máscara dinâmica de telefone (RegEx) e modal customizado de sucesso sem recarregar a página bruscamente.
SEO Técnico Integrado: Implementação de Rich Snippets (JSON-LD LocalBusiness), Meta Tags completas (OpenGraph para redes sociais), mapa do site (sitemap.xml) e arquivo robots.txt configurados.
Configuração de Servidor (URLs Amigáveis): Regras de reescrita para remover a extensão .html das URLs, configuradas tanto para ambientes Linux (.htaccess) quanto Windows (web.config).
Design Responsivo: Adaptação completa para dispositivos móveis, tablets e telas ultrawide, com layout shifts controlados.
📂 Estrutura de Arquivos
/
├── css/                   # Folhas de estilo modulares
│   ├── global.css         # Variáveis e regras globais de UI
│   ├── home.css           # Estilos específicos da página inicial
│   ├── servicos.css       # Layout das especialidades e processos
│   └── contato.css        # Layout do form e painel de informações
├── js/                    # Scripts em Vanilla JS
│   ├── global.js          # Lógica da navbar, menu mobile e scroll reveal
│   ├── home.js            # Interações specíficas da home
│   └── contato.js         # Manipulação do form, drag-and-drop e máscaras
├── img/                   # Assets otimizados (imagens e vídeos)
├── index.html             # Página Inicial
├── servicos.html          # Página de Serviços (Vídeo Hero, Galerias)
├── contato.html           # Formulário de Orçamento
├── politica-privacidade.html # Termos Legais (LGPD)
├── 404.html               # Página de Erro Customizada
├── .htaccess              # Regras de URL amigável para Servidor Apache
├── web.config             # Regras de URL amigável para IIS Windows
├── robots.txt             # Diretivas para motores de busca
└── sitemap.xml            # Mapa do site estruturado


🚀 Como Executar Localmente
Por ser um projeto puramente estático (HTML/CSS/JS), não há necessidade de dependências pesadas (Node.js, Webpack, etc).
Faça o clone do repositório.
Abra a pasta do projeto no VS Code (ou no editor de sua preferência).
Utilize a extensão Live Server para simular o ambiente web e evitar problemas com políticas de CORS ao rodar o JavaScript localmente, ou abra o arquivo index.html diretamente no navegador (recursos de URL sem extensão não funcionarão localmente sem um servidor configurado).
