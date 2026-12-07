export default {
  lang: 'pt', dir: 'ltr', locale: 'pt_BR', path: '/pt/', native: 'Português',
  title: 'Verificador de links quebrados grátis – Verifique os links do seu site',
  description: 'Verifique os links quebrados do seu site com nossa ferramenta gratuita e de código aberto. Sem cadastro, sem instalação.',
  h1: 'Verificador de links quebrados grátis',
  lead: 'Verifique os links quebrados do seu site com nossa ferramenta online gratuita e de código aberto. Encontre links mortos e erros 404. Sem cadastro, sem instalação.',
  trust: ['100% grátis', 'Código aberto', 'Sem cadastro', 'Sem instalação'],
  ogAlt: 'Verificador de links quebrados grátis: encontre links mortos e erros 404 no seu site',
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
  nav: {home: 'Início', howItWorks: 'Como funciona', faq: 'Perguntas frequentes', blog: 'Blog', about: 'Sobre', privacy: 'Política de privacidade', help: 'Ajuda e links úteis', feedback: 'Enviar feedback', github: 'GitHub', sourceCode: 'Código-fonte no GitHub', license: 'Licença MIT', contribute: 'Contribuir', bugs: 'Relatar um bug', menu: 'Menu', language: 'Idioma', en: ' (em inglês)', tagline: 'Um verificador de links quebrados gratuito e de código aberto. Sem cadastro, sem instalação.'},
  features: ['Analisa um site inteiro (até 100 páginas) ou uma única página', 'Verifica links internos e externos', 'Verificação opcional de imagens', 'Mostra a página e o texto de cada link quebrado', 'Segue redirecionamentos (até 5)', 'Ignora respostas antibots (401, 403, 429, 999) em links externos', 'Copia o relatório ou exporta em CSV'],
  sections: [
    {id: 'how-to', h2: 'Como verificar os links quebrados de um site', html: `
<ol>
<li><b>Digite a URL do seu site</b> no campo acima, por exemplo <code>exemplo.com</code>.</li>
<li><b>Escolha o alcance</b> em “Opções de verificação”: o site inteiro (a ferramenta segue seus links internos, até 100 páginas) ou somente esta página. Você também pode incluir links externos e imagens.</li>
<li><b>Clique em “Verificar links”.</b> Cada link encontrado é testado, seis de cada vez, e a barra de progresso mostra quantos faltam.</li>
<li><b>Corrija o que o relatório lista.</b> Cada linha mostra a URL quebrada, o texto do link, a página onde ele aparece e o erro. Copie a lista ou exporte em CSV para trabalhar nela.</li>
</ol>`},
    {id: 'why', h2: 'Por que usar nosso verificador de links grátis?', html: `
<ul class="feat">
<li><b>Grátis, sem cadastro</b>Abra a página e verifique seu site. Sem conta, sem teste e sem plano pago.</li>
<li><b>Nada para instalar</b>Funciona em qualquer navegador moderno, no computador e no celular. Nosso servidor busca as páginas para você.</li>
<li><b>Site inteiro ou uma página</b>Rastreie até 100 páginas do seu site ou teste apenas a página informada.</li>
<li><b>Onde corrigir</b>Cada link quebrado vem com o texto do link e a página exata onde ele aparece.</li>
<li><b>Menos alarmes falsos</b>Os redirecionamentos são seguidos, e sites externos que bloqueiam bots (401, 403, 429, 999) não são marcados como quebrados.</li>
<li><b>Exporte seu relatório</b>Copie os resultados ou baixe-os em CSV para sua planilha.</li>
</ul>`},
    {id: 'what', h2: 'O que são links quebrados?', html: `
<p>Um link quebrado é um link que não leva aonde deveria. Ao clicar, aparece um erro em vez da página esperada: na maioria das vezes <b>404 Not Found</b>, às vezes <b>410 Gone</b>, um erro do servidor (5xx) ou uma mensagem de “site inacessível” quando o domínio não existe mais.</p>
<p>Links quebram quando uma página é excluída ou movida sem redirecionamento, quando uma URL é digitada errado, quando um site muda de estrutura ou quando um site externo sai do ar. Mesmo sites bem cuidados acumulam links mortos com o tempo, por isso vale a pena verificá-los regularmente.</p>`},
    {id: 'seo', h2: 'Como os links quebrados afetam o SEO', html: `
<p>Os buscadores descobrem páginas seguindo links. De acordo com a <a href="{google}" hreflang="en">documentação do Google sobre códigos HTTP</a> (em inglês), o Google não indexa URLs que retornam um erro 4xx e as remove do índice se já estavam indexadas. Um link para uma dessas URLs leva os rastreadores a um beco sem saída.</p>
<p>Links internos quebrados também impedem que os visitantes cheguem ao conteúdo linkado, e deixam de ajudar os buscadores a descobrir essa página. Corrigi-los, ou redirecionar páginas removidas para a melhor substituta com um <b>redirecionamento 301</b>, mantém seu site fácil de rastrear e agradável de usar.</p>`},
    {id: 'open-source', h2: 'Um verificador de links quebrados de código aberto', html: `
<p>O código-fonte completo desta ferramenta, a página web e o pequeno serviço PHP que busca os links, está publicado no <a href="{repo}">GitHub</a> sob a <a href="{license}">licença MIT</a>. Você pode ler exatamente como os links são verificados, hospedá-la no seu próprio servidor (PHP 7.4+ com a extensão cURL) e sugerir melhorias.</p>
<p>Encontrou um problema? <a href="{issues}">Relate um bug</a>. Quer ajudar? Leia o <a href="{contrib}">guia de contribuição</a> (em inglês).</p>`}
  ],
  faqTitle: 'Perguntas frequentes',
  faqMore: 'Mais perguntas e respostas (em inglês)',
  faq: [
    {q: 'Como verifico os links quebrados do meu site?', a: 'Digite o endereço do seu site no campo no topo desta página e clique em “Verificar links”. A ferramenta lê suas páginas, segue seus links internos (até 100 páginas), testa cada link encontrado e lista cada link quebrado com a página onde ele aparece.'},
    {q: 'O que é um verificador de links quebrados?', a: 'É uma ferramenta que acessa cada link de uma página ou de um site e aponta os que falham, por exemplo links que retornam um erro 404 ou apontam para um domínio que não existe mais.'},
    {q: 'Este verificador de links é totalmente grátis?', a: 'Sim. Não há plano pago, teste nem cartão de crédito. A ferramenta é gratuita, e seu código-fonte pode ser reutilizado sob a licença MIT.'},
    {q: 'Preciso criar uma conta?', a: 'Não. Não há cadastro nem login: abra a página, digite uma URL e comece a verificação.'},
    {q: 'Preciso instalar algum programa?', a: 'Não. O verificador funciona no seu navegador e nosso servidor busca as páginas para você. Se preferir, você também pode hospedar sua própria cópia com o código do GitHub.'},
    {q: 'Este verificador de links é de código aberto?', a: 'Sim. O código-fonte completo está disponível no <a href="{repo}">GitHub</a> sob a licença MIT.'},
    {q: 'Links quebrados afetam o SEO?', a: 'Podem afetar. O Google não indexa páginas que retornam um erro 4xx, então links para elas levam os rastreadores a um beco sem saída, e os visitantes que clicam saem decepcionados. Corrigir links quebrados, ou redirecionar páginas removidas com um redirecionamento 301, mantém seu site fácil de rastrear e de usar.'},
    {q: 'Qual é a diferença entre um link morto e um link quebrado?', a: 'Os dois termos são usados quase sempre como sinônimos. “Link morto” geralmente significa que o destino sumiu de vez (erro 404 ou 410, ou domínio expirado), enquanto “link quebrado” abrange qualquer link que não funciona, incluindo erros do servidor e URLs digitadas errado. Nos links externos, esta ferramenta só aponta links mortos, para evitar alarmes falsos de sites que bloqueiam requisições automáticas.'},
    {q: 'Como corrijo os links quebrados do meu site?', a: 'Abra a página indicada na coluna “Encontrado em”, localize o link pelo texto e então corrija a URL, aponte-a para uma página que funcione ou remova o link. Se uma página do seu site foi movida ou excluída, adicione um redirecionamento 301 da URL antiga para a melhor substituta. Depois, rode a verificação de novo para confirmar.'}
  ]
};
