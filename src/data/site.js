export const NEGOCIO = {
  nome: 'Santos Refrigeração Comercial',
  marca: 'Santos Refrigeração',
  site: 'https://www.santosrefricomercial.com.br',
  telefone: '(21) 96782-6279',
  telefoneE164: '+5521967826279',
  whatsapp: '5521967826279',
  cnpj: '62.899.580/0001-58',
  anos: 12,
  endereco: {
    rua: 'Av. Dom Hélder Câmara, 10229 - Cascadura',
    cidade: 'Rio de Janeiro', estado: 'RJ', cep: '21380-002', pais: 'BR',
  },
  geo: { lat: -22.880818, lng: -43.325838 },
  horario: 'Seg–Sex · 8h às 18h · Sáb · 8h às 13h',
  google: {
    perfil: 'https://g.page/r/CeLzyrBgWaOwEBM',
    review: 'https://g.page/r/CeLzyrBgWaOwEBM/review',
    maps: 'https://maps.google.com/maps?cid=12728115243696976866',
  },
};

// Nó schema.org do negócio. UMA definição só, com @id fixo, usada pela home e
// por toda página de serviço. Antes cada página de serviço declarava um
// LocalBusiness anônimo e incompleto como provider: 20 entidades soltas
// disputando com a da home, sem geo, horário nem sameAs. Agora todas as
// páginas repetem este mesmo @id e o Google consolida num negócio só.
// Não adicione '@context' aqui — quem usa é que declara.
export const EMPRESA_SCHEMA = {
  '@type': 'HVACBusiness',
  '@id': NEGOCIO.site + '/#business',
  name: NEGOCIO.nome,
  alternateName: NEGOCIO.marca,
  url: NEGOCIO.site + '/',
  telephone: NEGOCIO.telefoneE164,
  priceRange: '$$',
  image: NEGOCIO.site + '/assets/gelinho-grande.png',
  logo: NEGOCIO.site + '/assets/favicon-512.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: NEGOCIO.endereco.rua,
    addressLocality: NEGOCIO.endereco.cidade,
    addressRegion: NEGOCIO.endereco.estado,
    postalCode: NEGOCIO.endereco.cep,
    addressCountry: NEGOCIO.endereco.pais,
  },
  geo: { '@type': 'GeoCoordinates', latitude: NEGOCIO.geo.lat, longitude: NEGOCIO.geo.lng },
  areaServed: [{ '@type': 'City', name: 'Rio de Janeiro' }, { '@type': 'AdministrativeArea', name: 'Grande Rio' }],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '08:00', closes: '13:00' }],
  taxID: NEGOCIO.cnpj,
  sameAs: [NEGOCIO.google.perfil, NEGOCIO.google.maps],
  hasMap: NEGOCIO.google.maps,
};

export const MENU = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Quem somos', href: '/#about' },
  { label: 'Área de atendimento', href: '/#area' },
  { label: 'Contato', href: '/contato.html' },
];

export const AREAS = ['Centro', 'Zona Sul', 'Zona Norte', 'Zona Oeste', 'Niterói', 'São Gonçalo', 'Duque de Caxias', 'Nova Iguaçu', 'São João de Meriti', 'Nilópolis'];
// Cidades com página própria (chips da home viram link)
export const AREA_PAGINAS = {
  'Zona Norte': '/refrigeracao-cascadura.html',
  'Niterói': '/refrigeracao-comercial-niteroi.html',
  'São Gonçalo': '/refrigeracao-comercial-sao-goncalo.html',
  'Duque de Caxias': '/refrigeracao-comercial-duque-de-caxias.html',
  'Nova Iguaçu': '/refrigeracao-comercial-nova-iguacu.html',
  'São João de Meriti': '/refrigeracao-comercial-sao-joao-de-meriti.html',
  'Nilópolis': '/refrigeracao-comercial-nilopolis.html',
};

// Grade da home: um card por equipamento. Subserviços como links reais dentro
// do card — é o que mantém as páginas filhas a um clique da home.
// ATENÇÃO: esta grade NÃO sai do conteudo.json. Página nova não aparece aqui
// sozinha; o rodapé sim, esse lê os dados.
export const GRADE_HOME = [
  ['/assets/icon-p-camara.webp', 'Câmara fria', 'Projeto, instalação, conserto e manutenção de câmaras frias para resfriados e congelados.', '/camara-fria.html', [
    ['Projeto e instalação', '/instalacao-de-camara-fria.html'],
    ['Manutenção', '/manutencao-de-camara-fria.html'],
  ]],
  ['/assets/icon-p-chopeira.webp', 'Chopeiras', 'Instalação, conserto e manutenção de chopeiras comerciais, com assepsia e sanitização das linhas de chopp.', '/chopeiras.html', [
    ['Assepsia', '/assepsia-de-chopeira.html'],
  ]],
  ['/assets/icon-p-gela-caneca.webp', 'Gela Caneca', 'Manutenção e conserto de gela caneca para bares que precisam manter canecas e copos resfriados.', '/gela-caneca.html'],
  ['/assets/icon-p-ar.webp', 'Ar condicionado', 'Ar condicionado comercial e residencial: instalação, manutenção e higienização.', '/ar-condicionado.html', [
    ['Instalação', '/instalacao-ar-condicionado.html'],
    ['Manutenção', '/manutencao-ar-condicionado.html'],
    ['Higienização', '/higienizacao-ar-condicionado.html'],
    ['Tubulação', '/tubulacao-ar-condicionado.html'],
    ['PMOC', '/pmoc.html'],
  ]],
  ['/assets/icon-p-geladeira.webp', 'Geladeira comercial', 'Conserto e manutenção de refrigeradores comerciais para restaurantes, mercados, padarias e outros negócios de alimentação.', '/geladeira-comercial.html', [
    ['Expositor de bebidas', '/expositor-de-bebidas.html'],
    ['Cervejeira', '/cervejeira.html'],
    ['Geladeira industrial', '/conserto-de-geladeira.html'],
    ['Freezer comercial', '/conserto-de-freezer-comercial.html'],
  ]],
  ['/assets/icon-balcao-foto.webp', 'Balcão refrigerado', 'Conserto e manutenção de balcões refrigerados, vitrines e balcões de frios, açougue, pescado e alimentos.', '/balcao-refrigerado.html'],
  ['/assets/icon-p-ilha.webp', 'Ilha de congelados', 'Manutenção de ilhas de congelados e expositores usados em mercados e estabelecimentos comerciais.', '/ilha-de-congelados.html'],
  ['/assets/icon-p-ultra-freezer.webp', 'Ultra freezer', 'Conserto e manutenção de ultra freezer de cozinha, também chamado de ultracongelador.', '/ultra-freezer.html'],
  ['/assets/icon-p-refresqueira.webp', 'Refresqueira', 'Conserto e manutenção de refresqueira para lanchonete, comércio e evento.', '/refresqueira.html'],
  ['/assets/icon-p-maquina-gelo.webp', 'Máquina de gelo', 'Diagnóstico técnico, conserto e manutenção de máquinas de gelo para bares, restaurantes, hotéis e outros comércios.', '/maquina-de-gelo.html'],
  ['/assets/icon-p-adega.webp', 'Adega climatizada de vinhos', 'Manutenção e instalação de adega climatizada de vinhos.', '/adega-vinhos.html'],
];

export const wa = (msg) =>
  'https://wa.me/' + NEGOCIO.whatsapp + '?text=' + encodeURIComponent(msg);
