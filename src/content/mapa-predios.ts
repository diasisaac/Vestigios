/*
 * Os cinco imóveis do Mapa dos Dados, conforme a Especificação Final do
 * Jornalismo e o roteiro "Textos oficiais" (Narrativas Inovadoras, 2026.2).
 * Nenhum imóvel ou número entra aqui sem estar no roteiro (regra editorial 1).
 *
 * Só `import type`: scripts/gerar-mapa-prototipo.mjs lê este arquivo direto no
 * Node, que apaga os tipos mas não resolve imports sem extensão.
 */
import type { Predio } from "../types/mapa";

const ORIGEM_PONTO =
  "Especificação Final do Jornalismo: ponto de referência para o marcador";

export const prediosOficiais: readonly Predio[] = [
  {
    id: "valdemar",
    nome: "Teatro Valdemar de Oliveira",
    localizacao: "Praça Oswaldo Cruz, s/n, Boa Vista, Recife - PE",
    bairro: "Boa Vista",
    coordenada: {
      latitude: -8.0598,
      longitude: -34.8893,
      coordenadaAproximada: false,
      origem: ORIGEM_PONTO,
    },
    situacao: "abandonado",
    situacaoDetalhe:
      "Fechado desde março de 2020. Em 2026, a Defesa Civil o classificou com alto risco de desabamento.",
    tombamento: { status: "em_processo", orgao: "Fundarpe", ano: 2026 },
    protecaoDetalhe:
      "Processo de tombamento estadual em andamento na Fundarpe. O prédio ainda não é tombado.",
    resumo:
      "Inaugurado em 23 de maio de 1971 como Nosso Teatro, pelo empenho de Valdemar de Oliveira, fundador do Teatro de Amadores de Pernambuco (TAP) em 1941. Recebeu o nome dele depois de sua morte, em 1977. Sofreu dois grandes incêndios: em 19 de outubro de 1980, com reinauguração em 1982, e em 7 de fevereiro de 2024. Em 2023, o prédio já era alvo de arrombamentos, roubos e depredações.",
    anoReferencia: 2026,
    materiaSlug: "valdemar",
    fonteIds: [
      "g1-valdemar-alto-risco-2026",
      "diario-pe-valdemar-tombamento-2026",
      "cbn-valdemar-proprietarios-2023",
      "terra-valdemar-alto-risco-2026",
      "continente-teatros-2026",
      "hemeroteca-digital-bn",
      "folha-pe-valdemar-2023",
      "g1-valdemar-incendio-2024",
    ],
  },
  {
    id: "casarao-varzea",
    nome: "Casarão da Várzea",
    localizacao: "Rua Azeredo Coutinho, nº 130, Várzea, Recife - PE",
    bairro: "Várzea",
    coordenada: {
      latitude: -8.0468,
      longitude: -34.9598,
      coordenadaAproximada: false,
      origem: ORIGEM_PONTO,
    },
    situacao: "em_restauro",
    situacaoDetalhe:
      "A obra física de restauro ainda não foi iniciada. Em julho de 2025, a Prefeitura instalou tapumes para ações de zeladoria e contratou uma empresa de engenharia para elaborar estudos e projetos urbanísticos de restauro.",
    tombamento: { status: "iep", orgao: "Prefeitura do Recife", ano: 2015 },
    protecaoDetalhe:
      "Classificado como IEP em 21 de maio de 2015. Está no Setor de Preservação Ambiental da ZEPH-07, do Plano Diretor (Lei nº 17.511/2008). A propriedade é da Prefeitura do Recife.",
    resumo:
      "Inaugurado em 27 de maio de 1905 como residencial Villa Therezinha. Em 1944, passou a abrigar o Hospital Odontológico Magitot, o primeiro hospital odontológico da América Latina; em 1986, serviu de comitê de uma campanha ao governo do estado. Sofreu um incêndio em 1992. Em 2020, a Justiça determinou, em ação do Ministério Público de Pernambuco, que a Prefeitura o restaurasse. Em 2024, o Movimento Salve o Casarão da Várzea propôs transformá-lo em um Mercado Público Cultural.",
    anoReferencia: 2026,
    materiaSlug: "casarao-varzea",
    fonteIds: [
      "vitruvius-casarao-varzea-2017",
      "g1-casarao-varzea-2026",
      "cpg-casarao-varzea-2025",
      "radio-jornal-casarao-varzea-2026",
      "jc-pe-casarao-varzea-2023",
    ],
  },
  {
    id: "ribamar",
    nome: "Igreja de São José do Ribamar",
    localizacao: "Praça São José do Ribamar / Rua do Muniz, São José, Recife - PE",
    bairro: "São José",
    coordenada: {
      latitude: -8.0689,
      longitude: -34.8784,
      coordenadaAproximada: false,
      origem: ORIGEM_PONTO,
    },
    situacao: "em_restauro",
    situacaoDetalhe:
      "Restauração iniciada pelo Iphan no primeiro semestre de 2026, com investimento de cerca de R$ 971 mil (2026). As visitas estão interrompidas desde 2019.",
    tombamento: { status: "tombado", orgao: "Iphan", ano: 1980 },
    protecaoDetalhe:
      "Tombamento federal, inscrito nos Livros do Tombo Histórico e das Belas Artes.",
    resumo:
      "A pedra fundamental foi lançada em 29 de junho de 1752 pela Irmandade dos Marceneiros, Carpinteiros e Pedreiros, e a imagem de São José entrou no templo em 1754. De 1844 a 1864, foi matriz provisória da freguesia de São José. A fachada de 1902 reúne símbolos de São José e da maçonaria. O solo úmido e salino e o rompimento de uma tesoura da cobertura aceleraram a degradação. Hoje a igreja está a cerca de 200 metros do Capibaribe.",
    anoReferencia: 2026,
    materiaSlug: "ribamar",
    fonteIds: [
      "pacheco-templo-e-seus-tempos",
      "luz-pertencimento-irmandade-artifices",
      "folha-pe-ribamar-restauracao-2021",
    ],
  },
  {
    id: "rua-da-guia-88",
    nome: "Edifício nº 88 da Rua da Guia",
    localizacao: "Rua da Guia, nº 88, Bairro do Recife, Recife - PE",
    bairro: "Recife",
    coordenada: {
      latitude: -8.0619,
      longitude: -34.8722,
      coordenadaAproximada: false,
      origem: ORIGEM_PONTO,
    },
    situacao: "demolido",
    situacaoDetalhe:
      "Demolição iniciada em junho de 2022, depois de mais de 20 anos de abandono e 10 anos sob monitoramento da Defesa Civil.",
    tombamento: { status: "nenhum" },
    protecaoDetalhe:
      "Dentro do perímetro de preservação do centro histórico, sem tombamento individual.",
    resumo:
      "O imóvel passou mais de duas décadas abandonado e foi monitorado pela Defesa Civil por dez anos antes de a demolição começar. A reportagem o usa para mostrar o que a espera custa.",
    anoReferencia: 2026,
    materiaSlug: "conceitos",
    secaoAncora: "o-que-a-espera-custa",
    fonteIds: [],
  },
  {
    id: "segadas-viana",
    nome: "Edifício Segadas Viana",
    localizacao: "Bairro de Santo Antônio, Recife - PE",
    bairro: "Santo Antônio",
    coordenada: {
      latitude: -8.0635,
      longitude: -34.8788,
      coordenadaAproximada: true,
      origem:
        "Especificação Final do Jornalismo: centro aproximado da zona de Santo Antônio, até a equipe de apuração confirmar o número predial",
    },
    situacao: "ocupado",
    situacaoDetalhe:
      "Ocupado desde 2021 por cerca de 120 famílias ligadas a movimentos sociais de luta pela moradia. Depois de um acordo com o INSS, o Governo de Pernambuco abriu chamamento público para o projeto de retrofit habitacional, pelo programa Morar Bem PE.",
    tombamento: { status: "nenhum" },
    resumo:
      "Antigo edifício administrativo do INSS. A reportagem o apresenta como exemplo de retrofit para moradia popular: prédios ociosos do centro podem ser reconvertidos para reduzir o déficit de habitação de interesse social.",
    anoReferencia: 2026,
    materiaSlug: "futuro",
    secaoAncora: "retrofit-segadas-viana",
    fonteIds: [],
  },
];
