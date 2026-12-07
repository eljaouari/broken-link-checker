export default {
  lang: 'pt', dir: 'ltr', locale: 'pt_BR', path: '/pt/', native: 'Português',
  title: 'Verificador de links quebrados grátis – Verifique os links do seu site',
  description: 'Verifique os links quebrados do seu site com nossa ferramenta gratuita e de código aberto. Sem cadastro, sem instalação.',
  h1: 'Verificador de links quebrados grátis',
  lead: 'Verifique os links quebrados do seu site com nossa ferramenta online gratuita e de código aberto. Encontre links mortos e erros 404. Sem cadastro, sem instalação.',
  ogAlt: 'Verificador de links quebrados grátis: encontre links mortos e erros 404 no seu site',
  banner: 'Ver este site em português',
  ui: {
    skip: 'Ir para o verificador', cardTitle: 'Verifique os links quebrados do seu site', inputLabel: 'URL do site ou da página que você quer verificar',
    options: 'Opções de verificação', scopeSite: 'Site inteiro (até 100 páginas)', scopePage: 'Somente esta página',
    ext: 'Incluir links externos', img: 'Verificar também as imagens', stop: 'Parar', results: 'Resultados',
    statBroken: 'Links quebrados', statPages: 'Páginas analisadas', statLinks: 'Links verificados',
    intro: 'Estes links estão inacessíveis ou retornam um erro. Acesse as páginas onde eles aparecem para corrigi-los.',
    copy: 'Copiar', csv: 'Exportar CSV', thLink: 'Link quebrado', thPage: 'Encontrado em', thError: 'Erro', clean: 'Nenhum link quebrado',
    noscript: 'O verificador precisa de JavaScript. Ative-o no seu navegador para verificar seus links.'
  },
  js: {
    check: 'Verificar links', checking: 'Verificando…', reading: 'Lendo a página…',
    checkingN: 'Verificando · {done} / {all}', crawling: 'Rastreando · {pages} · {links} encontrados',
    pages: {one: '{n} página', other: '{n} páginas'}, links: {one: '{n} link', other: '{n} links'},
    invalidUrl: 'Digite uma URL válida, por exemplo exemplo.com', copied: 'Copiado para a área de transferência',
    pageError: 'A página retorna {code} ({reason}), então seus links não podem ser lidos.', unreachable: 'A página está inacessível: {error}.',
    serviceDown: 'O serviço de verificação não está respondendo. Tente novamente em instantes.',
    noLinks: 'Nenhum link para verificar.', noLinksExt: 'Ative “Incluir links externos” nas opções para encontrar mais.',
    stopped: 'Análise interrompida antes do fim: os resultados são parciais.', allGood: 'Todos os links das {pages} analisadas funcionam.',
    looking: 'Procurando links quebrados…', linkText: 'Texto do link: “{t}”', imgNoAlt: 'Imagem sem texto alternativo', linkNoText: 'Link sem texto',
    times: ' · {n} vezes', homepage: 'Página inicial', foundOn: 'Encontrado em', error: 'Erro',
    reasons: {400: 'Requisição inválida', 404: 'Página não encontrada', 405: 'Método não permitido', 408: 'Tempo de requisição esgotado', 410: 'Página removida', 451: 'Indisponível por motivos legais', 500: 'Erro do servidor', 502: 'Gateway inválido', 503: 'Site indisponível', 504: 'Tempo do gateway esgotado'},
    errors: {'Domain not found': 'Domínio não encontrado', 'Connection refused': 'Conexão recusada', 'Timed out': 'Tempo esgotado', 'Invalid SSL certificate': 'Certificado SSL inválido', 'Too many redirects': 'Redirecionamentos demais', 'Unreachable': 'Inacessível', 'Internal address refused': 'Endereços privados ou internos não podem ser verificados', 'Invalid URL': 'URL inválida', 'Unsupported protocol': 'Somente links http e https podem ser verificados', 'Port not allowed': 'Somente as portas 80, 443, 8080 e 8443 podem ser verificadas', 'Too many checks, please wait a minute.': 'Verificações demais, aguarde um minuto.', 'URL missing or too long.': 'URL ausente ou longa demais.', 'Origin not allowed.': 'Origem não permitida.', 'Checker service unavailable': 'Serviço de verificação indisponível', 'no response': 'sem resposta'},
    csv: ['Página de origem', 'Título da página', 'Texto do link', 'Contexto', 'Link quebrado', 'Código', 'Motivo', 'Ocorrências na página']
  },
  nav: {home: 'Início', howItWorks: 'Como funciona', faq: 'Perguntas frequentes', blog: 'Blog', about: 'Sobre', privacy: 'Política de privacidade', help: 'Ajuda e links úteis', feedback: 'Enviar feedback', github: 'GitHub', sourceCode: 'Código-fonte no GitHub', license: 'Licença MIT', contribute: 'Contribuir', bugs: 'Relatar um bug', menu: 'Menu', language: 'Idioma', en: ' (em inglês)', close: 'Fechar'},
  features: ['Analisa um site inteiro (até 100 páginas) ou uma única página', 'Verifica links internos e externos', 'Verificação opcional de imagens', 'Mostra a página e o texto de cada link quebrado', 'Segue redirecionamentos (até 5)', 'Ignora respostas antibots (401, 403, 429, 999) em links externos', 'Copia o relatório ou exporta em CSV']
};
