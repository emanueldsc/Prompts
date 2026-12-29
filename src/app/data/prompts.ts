import {CategoryOption, PromptCommand, WritingPillar} from '../models/prompt-command';

export const CATEGORY_OPTIONS: CategoryOption[] = [
  {id: 'todos', label: 'Todos os comandos'},
  {id: 'artes', label: 'Artes & Visuais'},
  {id: 'textos', label: 'Textos & Copy'},
  {id: 'social', label: 'Redes & Vídeo'},
  {id: 'estrategia', label: 'Estratégia & Ideias'},
  {id: 'produtividade', label: 'Produtividade'},
];

export const PROMPT_COMMANDS: PromptCommand[] = [
  {
    slug: 'brandkit',
    command: '/brandkit',
    title: 'Identidade Visual Completa a partir do Logo',
    detailTitle: 'Identidade Visual Completa',
    category: 'estrategia',
    categoryLabel: 'Estratégia & Ideias',
    detailCategoryLabel: 'Artes & Visuais',
    shortLabel: 'Branding',
    tool: 'ChatGPT / Gemini',
    detailTool: 'ChatGPT / IA de Imagem',
    summary:
      'Transforma o logo da marca em identidade visual completa com paleta de cores, tipografia, tom visual e aplicações práticas.',
    detailSummary:
      'Transforma o logo da marca em um guia visual completo com paleta de cores, tipografia, grafismos e aplicações prontas para apresentação.',
    fileHint: 'Anexe o logo + preencha [campos]',
    searchKeywords: '/brandkit id visual identidade visual logo marca cores fontes aplicações',
    template: `/brandkit
Analise o logo enviado e crie uma Identidade Visual completa para a marca.

Segmento da marca: [ex: cafeteria artesanal, clínica odontológica]
Personalidade desejada: [ex: acolhedora, moderna, sofisticada]

Entregue:
1. Paleta de cores em HEX (primária, secundária, fundo e destaque)
2. Combinação de 2 fontes (títulos e textos) com estilo compatível
3. Direção fotográfica e elementos gráficos de apoio
4. Sugestões de aplicação em papelaria, redes sociais e embalagem.`,
    detailTemplate: `/brandkit
A partir do logo anexado, crie uma identidade visual completa e coerente para a marca.

Marca: {{marca}}
Segmento: {{segmento}}
Estilo desejado: {{estilo}}
Aplicações prioritárias: {{aplicacoes}}

Entregue em um board organizado:
1. Paleta de cores principal e de apoio com códigos HEX e proporção de uso
2. Par tipográfico (títulos e corpo de texto) que dialogue com o desenho do logo
3. Elementos gráficos ou texturas de apoio
4. Mockup limpo com as aplicações solicitadas em fundo neutro.`,
    yamlSummary:
      'Transforma o logo da marca em identidade visual completa com cores, fontes e aplicações.',
    yamlBodyPreview:
      'A partir do logo anexado, crie uma identidade visual completa e coerente para a marca...',
    variables: [
      {
        key: 'marca',
        label: 'Marca',
        placeholder: 'Ex: Café Serra Verde',
        defaultToken: '[nome da marca]',
      },
      {
        key: 'segmento',
        label: 'Segmento',
        placeholder: 'Ex: Cafeteria artesanal',
        defaultToken: '[nicho ou mercado de atuação]',
      },
      {
        key: 'estilo',
        label: 'Estilo desejado',
        placeholder: 'Ex: Editorial orgânico e acolhedor',
        defaultToken: '[minimalista, editorial, vibrante ou luxo]',
      },
      {
        key: 'aplicacoes',
        label: 'Aplicações prioritárias',
        placeholder: 'Ex: Copo, embalagem e feed',
        defaultToken: '[cartão de visita, embalagem, feed do Instagram e fachada]',
      },
    ],
    tips: [
      'Envie o logo em PNG com fundo transparente ou fundo branco limpo.',
      'Defina no máximo 2 ou 3 adjetivos de estilo para evitar misturas visuais.',
      'Depois da primeira resposta, peça variações isoladas de cada aplicação.',
    ],
    relatedSlugs: ['bilboard', 'packshot', 'adshot'],
  },
  {
    slug: 'bilboard',
    command: '/bilboard',
    title: 'Anúncio Profissional para Outdoor',
    detailTitle: 'Anúncio Profissional para Outdoor',
    category: 'artes',
    categoryLabel: 'Artes & Visuais',
    shortLabel: 'Outdoor',
    tool: 'ChatGPT + Gerador de Imagem',
    summary:
      'Transforma um anúncio simples em uma peça de alto impacto com leitura rápida à distância, pronta para outdoor e mídia exterior.',
    detailSummary:
      'Adapta um anúncio simples em uma peça de alto impacto com leitura rápida à distância, pronta para outdoor e mídia exterior.',
    fileHint: 'Substitua os campos [entre colchetes]',
    searchKeywords: '/bilboard billboard outdoor mídia exterior anúncio profissional',
    template: `/bilboard
Transforme o rascunho/anúncio enviado em um layout profissional para outdoor (mídia exterior).

Marca/Produto: [nome e oferta principal]
Mensagem-chave: [máximo 6 palavras para leitura em 3 segundos]

Diretrizes:
- Proporção horizontal ampla (3:1 ou 16:9)
- Tipografia bold de altíssimo contraste e leitura à distância
- Hierarquia limpa: imagem protagonista + headline curta + logo/contato discreto
- Iluminação publicitária nítida e zero poluição visual.`,
    detailTemplate: `/bilboard
Transforme o rascunho/anúncio enviado em um layout profissional para outdoor (mídia exterior).

Marca/Produto: {{marca}}
Mensagem-chave: {{mensagem}}
Proporção: {{proporcao}}
Ambiente de exibição: {{ambiente}}

Diretrizes:
- Tipografia bold de altíssimo contraste e leitura à distância
- Hierarquia limpa: imagem protagonista + headline curta + logo/contato discreto
- Iluminação publicitária nítida e zero poluição visual.`,
    yamlSummary:
      'Adapta um anúncio simples para leitura rápida em mídia exterior com alto contraste.',
    yamlBodyPreview:
      'Transforme o rascunho/anúncio enviado em um layout profissional para outdoor (mídia exterior)...',
    variables: [
      {
        key: 'marca',
        label: 'Marca ou Produto',
        placeholder: 'Ex: Ótica Horizonte — 30% off',
        defaultToken: '[nome e oferta principal]',
      },
      {
        key: 'mensagem',
        label: 'Mensagem-chave',
        placeholder: 'Ex: Veja a cidade com nitidez',
        defaultToken: '[máximo 6 palavras para leitura em 3 segundos]',
      },
      {
        key: 'proporcao',
        label: 'Proporção',
        placeholder: 'Ex: 3:1 (Outdoor rodoviário)',
        defaultToken: '[3:1 ou 16:9]',
      },
      {
        key: 'ambiente',
        label: 'Ambiente de exibição',
        placeholder: 'Ex: Avenida urbana ao entardecer',
        defaultToken: '[rodovia, avenida urbana ou painel LED]',
      },
    ],
    tips: [
      'Limite a headline a no máximo 6 palavras para leitura em menos de 3 segundos.',
      'Evite incluir endereços longos, QR codes pequenos ou múltiplos telefones.',
      'Peça primeiro a versão limpa e depois ajuste o contraste de fundo para sol forte.',
    ],
    relatedSlugs: ['adshot', 'packshot', 'brandkit'],
  },
  {
    slug: 'artigo-blog',
    command: '/artigo-blog',
    title: 'Artigo Estruturado para Blog ou Newsletter',
    detailTitle: 'Artigo Estruturado para Blog ou Newsletter',
    category: 'textos',
    categoryLabel: 'Textos & Copy',
    shortLabel: 'Redação',
    tool: 'ChatGPT / Claude',
    summary:
      'Escreve textos longos com gancho inicial, subtítulos escaneáveis, exemplos práticos e conclusão clara sem soar robótico.',
    detailSummary:
      'Gera artigos e newsletters completos com introdução envolvente, subtítulos escaneáveis, exemplos concretos e fechamento acionável.',
    fileHint: 'Substitua os campos [entre colchetes]',
    searchKeywords: '/artigo-blog artigo blog newsletter redação texto seo conteúdo',
    template: `/artigo-blog
Atue como Editor e Redator Sênior com linguagem natural e objetiva.

Tema: [assunto do artigo]
Público-alvo: [quem vai ler]
Tom: [ex: didático, conversacional, analítico]
Tamanho aproximado: [ex: 800 palavras]

Entregue:
- 3 opções de título chamativo e claro
- Introdução curta que conecte com um problema real
- Desenvolvimento com subtítulos (H2) e listas práticas
- Fechamento com próximo passo ou pergunta para debate.`,
    detailTemplate: `/artigo-blog
Atue como Editor e Redator Sênior com linguagem natural e objetiva.

Tema: {{tema}}
Público-alvo: {{publico}}
Tom: {{tom}}
Tamanho aproximado: {{tamanho}}

Entregue:
- 3 opções de título chamativo e claro
- Introdução curta que conecte com um problema real
- Desenvolvimento com subtítulos (H2) e listas práticas
- Fechamento com próximo passo ou pergunta para debate.`,
    yamlSummary:
      'Escreve textos longos com gancho inicial, subtítulos escaneáveis e conclusão clara.',
    yamlBodyPreview:
      'Atue como Editor e Redator Sênior com linguagem natural e objetiva...',
    variables: [
      {
        key: 'tema',
        label: 'Tema',
        placeholder: 'Ex: Como organizar finanças de freelancer',
        defaultToken: '[assunto do artigo]',
      },
      {
        key: 'publico',
        label: 'Público-alvo',
        placeholder: 'Ex: Designers e devs independentes',
        defaultToken: '[quem vai ler]',
      },
      {
        key: 'tom',
        label: 'Tom de voz',
        placeholder: 'Ex: Didático e direto, sem jargões',
        defaultToken: '[ex: didático, conversacional, analítico]',
      },
      {
        key: 'tamanho',
        label: 'Tamanho aproximado',
        placeholder: 'Ex: 900 palavras',
        defaultToken: '[ex: 800 palavras]',
      },
    ],
    tips: [
      'Cole um parágrafo de exemplo do seu próprio texto para o modelo imitar seu estilo.',
      'Peça explicitamente para evitar frases clichê como "no mundo de hoje" ou "em suma".',
      'Revise os títulos depois de ler o rascunho final para alinhar promessa e entrega.',
    ],
    relatedSlugs: ['resumo-estudo', 'roteiro-reels', 'brandkit'],
  },
  {
    slug: 'packshot',
    command: '/packshot',
    title: 'Packshot Profissional para Catálogo',
    detailTitle: 'Foto de Produto para Catálogo',
    category: 'artes',
    categoryLabel: 'Artes & Visuais',
    shortLabel: 'Catálogo',
    tool: 'ChatGPT / Gerador de Imagem',
    summary:
      'Remove o fundo da foto original do produto e gera uma imagem limpa de estúdio pronta para catálogo de vendas e e-commerce.',
    detailSummary:
      'Remove o fundo da foto original do produto e entrega uma imagem limpa de estúdio com sombra natural, pronta para e-commerce.',
    fileHint: 'Anexe a foto do produto',
    searchKeywords: '/packshot remove background produto catálogo vendas fundo branco estúdio',
    template: `/packshot
Remova completamente o background da foto do produto enviada e crie um packshot profissional de estúdio para catálogo de vendas.

Fundo desejado: [ex: branco puro #FFFFFF ou cinza neutro suave]
Sombra: [ex: sombra de contato natural sutil na base]

Mantenha rótulos, cores, textura e proporções do produto 100% fiéis ao original, com iluminação comercial uniforme e recorte nítido.`,
    detailTemplate: `/packshot
Remova completamente o background da foto do produto enviada e crie um packshot profissional de estúdio para catálogo de vendas.

Produto: {{produto}}
Fundo desejado: {{fundo}}
Sombra: {{sombra}}
Ângulo e enquadramento: {{angulo}}

Mantenha rótulos, cores, textura e proporções do produto 100% fiéis ao original, com iluminação comercial uniforme e recorte nítido.`,
    yamlSummary:
      'Remove o fundo do produto e entrega foto limpa de estúdio para e-commerce.',
    yamlBodyPreview:
      'Remova completamente o background da foto do produto enviada e crie um packshot profissional...',
    variables: [
      {
        key: 'produto',
        label: 'Produto',
        placeholder: 'Ex: Frasco de sérum facial 30ml',
        defaultToken: '[nome e material do produto]',
      },
      {
        key: 'fundo',
        label: 'Fundo desejado',
        placeholder: 'Ex: Branco puro #FFFFFF',
        defaultToken: '[ex: branco puro #FFFFFF ou cinza neutro suave]',
      },
      {
        key: 'sombra',
        label: 'Tipo de sombra',
        placeholder: 'Ex: Sombra suave de contato na base',
        defaultToken: '[ex: sombra de contato natural sutil na base]',
      },
      {
        key: 'angulo',
        label: 'Ângulo e enquadramento',
        placeholder: 'Ex: Frontal centralizado com respiro de 15%',
        defaultToken: '[frontal, 3/4 ou vista superior]',
      },
    ],
    tips: [
      'Fotografe o produto em luz natural difusa antes de anexar para preservar as cores reais.',
      'Garanta que o rótulo esteja legível e sem reflexos fortes na foto original.',
      'Use o mesmo código HEX de fundo em toda a coleção para manter o catálogo uniforme.',
    ],
    relatedSlugs: ['adshot', 'ugc', 'bilboard'],
  },
  {
    slug: 'ugc',
    command: '/ugc',
    title: 'Cena Realista de Uso no Dia a Dia',
    detailTitle: 'Cena Realista de Uso (UGC)',
    category: 'social',
    categoryLabel: 'Redes & Vídeo',
    shortLabel: 'UGC Social',
    tool: 'ChatGPT / Gerador de Imagem',
    summary:
      'Transforma a foto do produto em uma cena espontânea e realista de uso cotidiano, ideal para gerar prova social e vendas.',
    detailSummary:
      'Coloca o produto em uma cena autêntica e cotidiana com luz natural de smartphone, ideal para redes sociais e anúncios de conversão.',
    fileHint: 'Anexe a foto do produto',
    searchKeywords: '/ugc cena realista uso produto dia a dia vendas social media',
    template: `/ugc
Transforme a foto do produto enviada em uma cena realista estilo UGC (conteúdo gerado por usuário) para venda no dia a dia.

Ambiente: [ex: bancada de cozinha iluminada pela manhã, mesa de café]
Pessoa/Ação: [ex: mãos segurando o produto em uso natural]

Estilo: fotografia autêntica de smartphone em luz natural, profundidade de campo realista, sem aparência artificial de estúdio, mantendo o produto fiel ao original.`,
    detailTemplate: `/ugc
Transforme a foto do produto enviada em uma cena realista estilo UGC (conteúdo gerado por usuário) para venda no dia a dia.

Ambiente: {{ambiente}}
Pessoa/Ação: {{acao}}
Período do dia / luz: {{luz}}
Formato: {{formato}}

Estilo: fotografia autêntica de smartphone em luz natural, profundidade de campo realista, sem aparência artificial de estúdio, mantendo o produto fiel ao original.`,
    yamlSummary:
      'Transforma a foto do produto em cena espontânea e realista de uso cotidiano.',
    yamlBodyPreview:
      'Transforme a foto do produto enviada em uma cena realista estilo UGC...',
    variables: [
      {
        key: 'ambiente',
        label: 'Ambiente',
        placeholder: 'Ex: Bancada de cozinha com plantas',
        defaultToken: '[ex: bancada de cozinha iluminada pela manhã, mesa de café]',
      },
      {
        key: 'acao',
        label: 'Pessoa / Ação',
        placeholder: 'Ex: Mãos abrindo o frasco em uso natural',
        defaultToken: '[ex: mãos segurando o produto em uso natural]',
      },
      {
        key: 'luz',
        label: 'Luz / Horário',
        placeholder: 'Ex: Manhã ensolarada pela janela lateral',
        defaultToken: '[manhã natural, fim de tarde quente ou luz suave de apartamento]',
      },
      {
        key: 'formato',
        label: 'Formato',
        placeholder: 'Ex: 4:5 (Feed) ou 9:16 (Stories)',
        defaultToken: '[4:5 para Feed ou 9:16 para Stories]',
      },
    ],
    tips: [
      'Pequenos objetos cotidianos ao fundo (xícara, caderno, planta) aumentam a credibilidade.',
      'Evite pedir "hiper-realista 8k"; descrever "foto de smartphone em luz natural" funciona melhor.',
      'Mantenha o enquadramento levemente imperfeito para soar como recomendação real.',
    ],
    relatedSlugs: ['adshot', 'packshot', 'roteiro-reels'],
  },
  {
    slug: 'resumo-estudo',
    command: '/resumo-estudo',
    title: 'Resumo Estruturado e Guia de Estudo',
    detailTitle: 'Resumo Estruturado e Guia de Estudo',
    category: 'produtividade',
    categoryLabel: 'Produtividade',
    shortLabel: 'Estudo',
    tool: 'ChatGPT / Claude',
    summary:
      'Transforma textos longos, aulas ou documentos em síntese por tópicos, conceitos-chave e perguntas de revisão prática.',
    detailSummary:
      'Sintetiza livros, transcrições e artigos densos em resumo executivo, analogias didáticas, pontos de atenção e quiz de revisão.',
    fileHint: 'Substitua os campos [entre colchetes]',
    searchKeywords: '/resumo-estudo resumo livro artigo estudo aprendizado produtividade flashcards',
    template: `/resumo-estudo
Atue como Tutor Didático e sintetize o conteúdo abaixo sem perder rigor.

Material: [cole o texto, transcrição ou tema]
Nível do leitor: [iniciante, intermediário ou avançado]

Entregue:
1. Resumo executivo em até 5 linhas
2. Principais conceitos explicados com analogias simples
3. Pontos de atenção ou erros comuns sobre o tema
4. 3 perguntas rápidas para testar o entendimento.`,
    detailTemplate: `/resumo-estudo
Atue como Tutor Didático e sintetize o conteúdo abaixo sem perder rigor.

Material: {{material}}
Nível do leitor: {{nivel}}
Objetivo da revisão: {{objetivo}}

Entregue:
1. Resumo executivo em até 5 linhas
2. Principais conceitos explicados com analogias simples
3. Pontos de atenção ou erros comuns sobre o tema
4. 3 perguntas rápidas para testar o entendimento.`,
    yamlSummary:
      'Transforma textos longos e aulas em síntese por tópicos e perguntas de revisão.',
    yamlBodyPreview:
      'Atue como Tutor Didático e sintetize o conteúdo abaixo sem perder rigor...',
    variables: [
      {
        key: 'material',
        label: 'Material ou tema',
        placeholder: 'Ex: Capítulo 3 sobre economia comportamental',
        defaultToken: '[cole o texto, transcrição ou tema]',
      },
      {
        key: 'nivel',
        label: 'Nível do leitor',
        placeholder: 'Ex: Intermediário',
        defaultToken: '[iniciante, intermediário ou avançado]',
      },
      {
        key: 'objetivo',
        label: 'Objetivo da revisão',
        placeholder: 'Ex: Preparar para prova ou reunião',
        defaultToken: '[prova, apresentação ou aplicação prática]',
      },
    ],
    tips: [
      'Divida textos muito extensos por capítulo para evitar que o resumo perca nuances.',
      'Responda às 3 perguntas de revisão antes de pedir o gabarito para fixar melhor.',
      'Em seguida, peça para transformar os conceitos em flashcards pergunta/resposta.',
    ],
    relatedSlugs: ['artigo-blog', 'roteiro-reels', 'brandkit'],
  },
  {
    slug: 'adshot',
    command: '/adshot',
    title: 'Anúncio Premium para Redes Sociais',
    detailTitle: 'Anúncio Premium para Redes',
    category: 'artes',
    categoryLabel: 'Artes & Visuais',
    shortLabel: 'Social Ads',
    tool: 'ChatGPT / IA de Imagem',
    summary:
      'Transforma uma foto simples em um anúncio premium pronto para usar em rede social, com iluminação de campanha, composição e espaço para copy.',
    detailSummary:
      'Eleva uma foto simples a um criativo publicitário premium com iluminação cinematográfica e respiro limpo para headline e CTA.',
    fileHint: 'Substitua os campos [entre colchetes]',
    searchKeywords:
      '/adshot anúncio premium rede social foto simples instagram tráfego pago artes',
    template: `/adshot
Transforme a foto simples em anexo em um anúncio premium pronto para usar em rede social.

Produto ou serviço: [descreva o item da foto]
Formato: [4:5 para Feed ou 9:16 para Stories/Reels]
Clima visual: [editorial sofisticado, vibrante ou minimalista]
Área livre para texto: [topo ou base, com fundo limpo para headline]

Aplique direção de arte publicitária, iluminação cinematográfica, contraste equilibrado e acabamento de campanha paga, preservando a fidelidade real do produto.`,
    detailTemplate: `/adshot
Transforme a foto simples em anexo em um anúncio premium pronto para usar em rede social.

Produto ou serviço: {{produto}}
Formato: {{formato}}
Clima visual: {{clima}}
Área livre para texto: {{areaTexto}}

Aplique direção de arte publicitária, iluminação cinematográfica, contraste equilibrado e acabamento de campanha paga, preservando a fidelidade real do produto.`,
    yamlSummary:
      'Transforma uma foto simples em anúncio premium pronto para rede social.',
    yamlBodyPreview:
      'Transforme a foto simples em anexo em um anúncio premium pronto para usar em rede social...',
    variables: [
      {
        key: 'produto',
        label: 'Produto ou serviço',
        placeholder: 'Ex: Tênis de corrida azul-marinho',
        defaultToken: '[descreva o item da foto]',
      },
      {
        key: 'formato',
        label: 'Formato',
        placeholder: 'Ex: 4:5 para Feed do Instagram',
        defaultToken: '[4:5 para Feed ou 9:16 para Stories/Reels]',
      },
      {
        key: 'clima',
        label: 'Clima visual',
        placeholder: 'Ex: Editorial sofisticado e contrastado',
        defaultToken: '[editorial sofisticado, vibrante ou minimalista]',
      },
      {
        key: 'areaTexto',
        label: 'Área livre para texto',
        placeholder: 'Ex: Topo com gradiente suave escuro',
        defaultToken: '[topo ou base, com fundo limpo para headline]',
      },
    ],
    tips: [
      'Adicione o texto e botão final no Canva ou Figma depois de gerar o fundo limpo.',
      'Mantenha a área de respiro alinhada com a cor do seu título para garantir leitura.',
      'Teste duas direções de clima visual para descobrir o criativo com maior CTR.',
    ],
    relatedSlugs: ['bilboard', 'packshot', 'ugc'],
  },
  {
    slug: 'roteiro-reels',
    command: '/roteiro-reels',
    title: 'Roteiro de Vídeo Curto (Reels/TikTok)',
    detailTitle: 'Roteiro de Vídeo Curto (Reels/TikTok)',
    category: 'social',
    categoryLabel: 'Redes & Vídeo',
    shortLabel: 'Vídeo curto',
    tool: 'ChatGPT',
    summary:
      'Escreve roteiro de 30 segundos com gancho visual nos 3 primeiros segundos, texto na tela e ritmo de cortes dinâmico.',
    detailSummary:
      'Cria um roteiro estruturado em tabela de tempo, imagem em tela e narração exata para maximizar retenção em vídeos de 30 segundos.',
    fileHint: 'Substitua os campos [entre colchetes]',
    searchKeywords: '/roteiro-reels vídeo curto tiktok shorts gancho cena social media',
    template: `/roteiro-reels
Crie um roteiro de 30 segundos para Reels/TikTok com foco em retenção.

Produto ou ideia: [tema do vídeo]
Estilo de gravação: [falando para câmera, B-roll com narração ou tutorial rápido]

Estruture em tabela com 3 colunas:
- Tempo (0-3s, 3-12s, 12-24s, 24-30s)
- O que aparece na tela (cena + texto grande)
- Fala ou narração exata.`,
    detailTemplate: `/roteiro-reels
Crie um roteiro de 30 segundos para Reels/TikTok com foco em retenção.

Produto ou ideia: {{tema}}
Estilo de gravação: {{estilo}}
Público-alvo: {{publico}}
Chamada final (CTA): {{cta}}

Estruture em tabela com 3 colunas:
- Tempo (0-3s, 3-12s, 12-24s, 24-30s)
- O que aparece na tela (cena + texto grande)
- Fala ou narração exata.`,
    yamlSummary:
      'Escreve roteiro de 30s com gancho visual, texto na tela e ritmo de cortes.',
    yamlBodyPreview:
      'Crie um roteiro de 30 segundos para Reels/TikTok com foco em retenção...',
    variables: [
      {
        key: 'tema',
        label: 'Produto ou ideia',
        placeholder: 'Ex: 3 erros ao tirar foto de produto no celular',
        defaultToken: '[tema do vídeo]',
      },
      {
        key: 'estilo',
        label: 'Estilo de gravação',
        placeholder: 'Ex: Tutorial rápido com B-roll',
        defaultToken: '[falando para câmera, B-roll com narração ou tutorial rápido]',
      },
      {
        key: 'publico',
        label: 'Público-alvo',
        placeholder: 'Ex: Donos de pequenas lojas online',
        defaultToken: '[quem assiste ao vídeo]',
      },
      {
        key: 'cta',
        label: 'Chamada final (CTA)',
        placeholder: 'Ex: Salve para aplicar na próxima foto',
        defaultToken: '[ação esperada no final]',
      },
    ],
    tips: [
      'Grave 2 variações de gancho (0–3s) para testar qual segura mais audiência.',
      'Leia a fala em voz alta cronometrando: 30 segundos comportam cerca de 70 palavras.',
      'Peça textos curtos de tela (até 5 palavras por corte) para facilitar a legenda.',
    ],
    relatedSlugs: ['ugc', 'artigo-blog', 'adshot'],
  },
];

export const WRITING_PILLARS: WritingPillar[] = [
  {
    number: 'Pilar 1',
    icon: 'person_celebrate',
    title: 'Defina o papel e o formato final',
    description:
      'Comece dizendo quem a IA deve incorporar (ex: Editor, Diretor de Arte ou Tutor) e o entregável exato: artigo, carrossel, imagem 16:9 ou resumo em tópicos.',
  },
  {
    number: 'Pilar 2',
    icon: 'palette',
    title: 'Troque pedidos vagos por critérios concretos',
    description:
      'Em vez de pedir algo "bom e criativo", especifique tom de voz, limite de palavras, iluminação, estilo visual ou estrutura de tópicos que você espera receber.',
  },
  {
    number: 'Pilar 3',
    icon: 'groups',
    title: 'Dê contexto de público e objetivo',
    description:
      'Informe quem vai consumir o conteúdo e o que a pessoa precisa entender, sentir ou fazer depois. Quanto mais claro o contexto, menos genérica é a resposta.',
  },
  {
    number: 'Pilar 4',
    icon: 'data_object',
    title: 'Padronize com variáveis [entre colchetes]',
    description:
      'Transforme seus prompts recorrentes em comandos /atalho com campos claros para reaproveitar em segundos em qualquer projeto.',
    highlightCommand: '/atalho',
  },
];

export function buildYamlSource(command: PromptCommand): string {
  const category = command.category;
  const title = command.detailTitle;
  const tool = command.detailTool ?? command.tool;
  return `---
comando: "${command.command}"
titulo: "${title}"
categoria: "${category}"
ferramenta: "${tool}"
resumo: "${command.yamlSummary}"
---

${command.yamlBodyPreview}`;
}
