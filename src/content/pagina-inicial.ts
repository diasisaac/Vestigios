import type {
  ConteudoGuia,
  ConteudoHero,
  ConteudoPrimeiraMateria,
  ConteudoQuebra,
  ItemNavegacao,
} from "../types/pagina-inicial";
import { pendente } from "./pendente";
import { negrito, negritoSublinhado, sublinhado } from "./texto";

export const rotuloNavegacao = "Capítulos da reportagem";

export const navegacao: readonly ItemNavegacao[] = [
  { rotulo: "O Recife", alvo: "o-recife" },
  { rotulo: "Guia de Leitura", alvo: "guia-de-leitura" },
  { rotulo: "o Problema", alvo: "o-problema" },
  { rotulo: "mapa dos dados", alvo: "mapa-dos-dados" },
  { rotulo: "os responsáveis", alvo: "os-responsaveis" },
  { rotulo: "o futuro", alvo: "o-futuro" },
];

export const hero: ConteudoHero = {
  fundo: pendente(
    "foto de fundo do Hero, com crédito e licença; Design e Jornalismo",
  ),
  afirmacao: "Recife",
  separador: ": ",
  convite: "uma alma perdida em meio a destroços",
  botao: { rotulo: "Explorar o Mapa", alvo: "mapa-dos-dados" },
};

export const primeiraMateria: ConteudoPrimeiraMateria = {
  alvo: "o-recife",
  rotulo: "O Recife",
  titulo: "Recife: uma alma perdida em meio a destroços",
  blocos: [
    {
      texto:
        "Recife, capital de Pernambuco conhecida como Veneza Brasileira. Cidade do frevo, dos rios e do mangue. Terra de Lenine, Nação Zumbi e Reginaldo Rossi. Local que abriga os mais bravos Leões do Norte. A cidade do Recife é marcada por uma história de luta, cultura e beleza, que carrega em seus prédios as memórias de cada pessoa que passou por ali. Nas últimas décadas, essa terra marcada por um encanto único passou a ser transformada em ruínas por um forte processo de deterioração. Prédios foram abandonados e destruídos, ruas ficaram mais vazias e a cidade, que antes era marcada por um movimento constante, perdeu sua chama, seu brilho e sua alma.",
    },
    {
      texto:
        "Ao longo da reportagem, você encontrará informações sobre o processo de deterioração que acontece no Recife. Reunimos dados, entrevistas e histórias que farão você entender o porquê isso está acontecendo na cidade. Através das memórias do Teatro Valdemar de Oliveira, analisamos a degradação sofrida por sua estrutura ao longo dos anos e como isso afeta a vida da população recifense. Também contamos a história de mais dois prédios: o Casarão da Várzea e a Igreja São José do Ribamar, que demonstram que a deterioração não acontece só em um local específico, mas também se espalha ao redor de toda a cidade. Além disso, você também irá compreender os órgãos responsáveis por uma possível revitalização e qual futuro pode ser esperado para a cidade que, um dia, já foi considerada um organismo vivo e pulsante.",
    },
  ],
};

export const quebra: ConteudoQuebra = {
  estrofes: [
    [
      "Recife, por quanto tempo mais você estará entre nós,",
      "contando suas memórias e histórias?",
    ],
    [
      "O Recife guarda nas paredes o que o tempo já esqueceu,",
      "nos casarões de portas fechadas,",
      "os sonhos de quem já viveu.",
    ],
    ["A cidade cresce, se apaga,", "vende o passado, esquece o chão."],
    ["E o que resta da velha paisagem", "sobrevive na recordação."],
    ["Volte, Recife! Sua ausência me aperta o coração."],
    ["Quantas gerações ainda vão te perder? Quantos te deixaram na mão?"],
    [
      "Recife, não deixe que o tempo",
      "leve o que não pode voltar:",
      "uma cidade sem memória",
      "desaprendeu a se amar.",
    ],
  ],
};

const iconePendente = pendente("ícone do conceito, Design");

export const guia: ConteudoGuia = {
  alvo: "guia-de-leitura",
  rotulo: "Guia de Leitura",
  titulo: "Conceitos importantes para entender esta reportagem",
  introducao:
    "Antes de seguir com a leitura, vale parar em alguns conceitos que ajudam a entender tudo o que vem depois.",

  prediosHistoricos: {
    cabecalho: {
      titulo: ["O que são ", sublinhado("prédios históricos"), "?"],
      paragrafos: [
        [
          "São construções antigas que guardam",
          negrito(" valor cultural, arquitetônico, social ou artístico"),
          " e ajudam a",
          negrito(" contar a história de uma cidade ou de um povo."),
        ],
      ],
    },
    imagem: pendente(
      "imagem do capítulo 1 (231 × 332 no Desktop), com crédito e licença; Design e Jornalismo",
    ),
    conceitos: [
      {
        titulo: "Memória e Identidade",
        texto:
          "Mostram como as pessoas viviam, trabalhavam e se relacionavam em cada época;",
      },
      {
        titulo: "Valor arquitetônico",
        texto:
          "Carregam estilos de época, como o colonial, o neoclássico, o barroco e o eclético, que ninguém reproduz mais;",
      },
      {
        titulo: "Funções na cidade",
        texto:
          "Abrigam museus, bibliotecas, teatros e órgãos públicos, atraem visitantes e servem de fonte de estudo para historiadores, arquitetos e urbanistas.",
      },
    ],
  },

  deterioracao: {
    cabecalho: {
      titulo: ["O que é ", sublinhado("deterioração"), "?"],
      paragrafos: [
        [
          "Deterioração é o processo em que algo passa de um estado bom ou íntegro para um estado pior: ",
          negrito("sofre dano, desgaste ou perde qualidade."),
        ],
        "Nesta reportagem, falamos dos prédios do Recife. A palavra aparece em dois sentidos:",
      ],
    },
    sentidos: [
      {
        titulo: "Dano material ou físico",
        texto:
          "Desgaste, estrago ou apodrecimento de estruturas pelo uso ou pela ação do tempo, como infiltrações, rachaduras e telhados que cedem.",
        icone: iconePendente,
      },
      {
        titulo: "Declínio figurado",
        texto:
          "Estado de decadência de uma região, de uma instituição ou de uma sociedade, que perde vida, gente e função.",
        icone: iconePendente,
      },
    ],
  },

  tombamento: {
    cabecalho: {
      titulo: ["O que é um ", sublinhado("tombamento"), "?"],
      paragrafos: [
        [
          "É um ato administrativo do ",
          negrito("poder público"),
          " que reconhece e ",
          negrito("protege o valor histórico"),
          ", ",
          negrito("cultural, arquitetônico, ambiental ou artístico"),
          " de um bem, móvel ou imóvel.",
        ],
      ],
    },
    mudancas: {
      titulo: ["O que muda quando um imóvel é ", negrito("tombado?")],
      efeitos: [
        {
          titulo: ["Objetiva mais ", sublinhado("proteção")],
          texto:
            "O tombamento impede a destruição, a demolição, a mutilação ou a descaracterização do bem, para que as próximas gerações também possam conhecê-lo.",
          icone: iconePendente,
        },
        {
          titulo: [sublinhado("Não"), " é desapropriação!"],
          texto: [
            "O Estado ",
            negrito("não toma posse"),
            " nem vira dono do bem.",
          ],
          icone: iconePendente,
        },
        {
          titulo: ["A ", sublinhado("propriedade"), " continua a mesma"],
          texto: [
            negrito("O dono continua dono"),
            ", mas assume ",
            negrito("deveres de conservação"),
            " e limites de uso.",
          ],
          icone: iconePendente,
        },
        {
          titulo: [sublinhado("Sem autorização"), ", nada acontece"],
          texto:
            "Qualquer reforma, restauração, pintura ou modificação precisa da autorização do órgão responsável.",
          icone: iconePendente,
        },
        {
          titulo: ["Existe ", sublinhado("indenização"), "?"],
          texto: [
            "Em regra, não existe, ",
            negrito("porque o proprietário não perde o bem."),
            " A exceção é o prejuízo anormal e comprovado.",
          ],
          icone: iconePendente,
        },
      ],
    },
    funcionamento: {
      titulo: [negrito("Como funciona"), " o tombamento?"],
      introducao:
        "Na esfera federal, o Decreto-Lei nº 25, de 1937, define o caminho:",
      etapas: [
        {
          titulo: "Abertura de Processo",
          paragrafos: [
            [
              "O ",
              negrito("Iphan"),
              " abre o processo por conta própria ou a pedido de qualquer pessoa,",
            ],
            "e a equipe técnica estuda se o bem merece proteção.",
          ],
        },
        {
          titulo: "Notificação do dono",
          paragrafos: [
            "O proprietário recebe a notificação e tem 15 dias para concordar ou contestar.",
          ],
        },
        {
          titulo: "Decisão",
          paragrafos: [
            [
              "Se o dono contesta, o",
              negrito(" Conselho Consultivo"),
              " do Iphan analisa o caso.",
            ],
            "Se ele não contesta, o processo segue direto para o Conselho.",
          ],
        },
        {
          titulo: "Registro",
          paragrafos: [
            [
              "Depois da aprovação, o órgão inscreve o bem no",
              negrito(" Livro do Tombo."),
            ],
          ],
        },
      ],
    },
    destaque: {
      titulo: "A proteção começa antes da decisão final",
      texto:
        "O tombamento provisório já vale como definitivo. Ou seja, a proteção começa assim que o dono recebe a notificação, sem esperar o fim da análise.",
      icone: iconePendente,
    },
  },

  protecao: {
    cabecalho: {
      titulo: [sublinhado("Quem protege"), " os prédios do Recife?"],
      paragrafos: ["Três esferas atuam na cidade:"],
    },
    instituicoes: [
      {
        esfera: [sublinhado("Federal")],
        nome: "Iphan",
        logo: pendente("logo do Iphan, com licença de uso; Design"),
      },
      {
        esfera: [sublinhado("Estadual")],
        nome: "Fundarpe",
        logo: pendente("logo da Fundarpe, com licença de uso; Design"),
      },
      {
        esfera: [sublinhado("Municipal")],
        nome: "Prefeitura",
        logo: pendente(
          "logo da Prefeitura do Recife, com licença de uso; Design",
        ),
      },
    ],
    iep: [
      "A Prefeitura criou, em 1997, os ",
      negrito("Imóveis Especiais de Preservação"),
      " (IEP): prédios de arquitetura significativa que ninguém pode demolir.",
    ],
    obrigacao: [
      "Quem mora ou é dono de um IEP precisa manter as características originais do imóvel ",
      negrito("por conta própria."),
    ],
    imagem: pendente(
      "imagem do capítulo 4 (837 × 268 no Desktop), com crédito e licença; Design e Jornalismo",
    ),
    impasse: [
      "É aqui que nasce um dos maiores impasses desta reportagem: ",
      negrito("preservar custa caro, e a "),
      negritoSublinhado("lei coloca a conta no dono."),
    ],
  },

  duracao: {
    cabecalho: {
      titulo: [sublinhado("Quanto tempo leva"), "?"],
      paragrafos: [
        "O decreto fixa prazos curtos para cada etapa (como os 15 dias do dono), mas não limita a duração total. Na prática, a análise pode durar anos. Há processos do Iphan que passaram duas décadas na fila:",
      ],
    },
    estatisticas: [
      {
        numero: "23",
        unidade: "anos",
        legenda: "Um caso em São Paulo tramita há cerca de 23 anos",
      },
      {
        numero: "18",
        unidade: "anos",
        legenda: "Um terreiro na Bahia esperou 18 anos pelo resultado",
      },
    ],
    pendencia: pendente(
      "prazo médio dos processos no Recife: o texto oficial diz que não há prazo médio oficial e que vale pedir o dado ao Iphan e à Fundarpe; Jornalismo",
    ),
  },

  panorama: {
    cabecalho: {
      titulo: [sublinhado("Quantos prédios"), " vivem essa situação no Recife"],
      paragrafos: [],
    },
    protegidos: {
      titulo: "Protegidos",
      estatisticas: [
        {
          numero: "263",
          legenda: "Imóveis Especiais de Preservação em 2022",
        },
        {
          numero: "47",
          legenda: "Bens tombados pelo Iphan em 2022",
        },
      ],
      observacao: [
        "Só nas zonas de preservação do centro histórico, a Prefeitura contou pelo menos ",
        negrito("4.191 imóveis."),
      ],
    },
    foraDaConta: {
      titulo: "Abandonados e em risco de cair",
      observacao: [
        "Só no bairro de Santo Antônio, um levantamento da ONG Habitat para a Humanidade identificou ",
        negrito("42 imóveis sem uso"),
        " e:",
      ],
      estatisticas: [
        {
          numero: "112",
          legenda: [
            "Prédios ",
            negrito("com mais de cinco andares"),
            " em algum estado de abandono.",
          ],
        },
        {
          numero: "136",
          legenda: [
            "Imóveis do centro com",
            negrito(" risco estrutural alto ou muito alto. "),
            "Segundo a Defesa Civil em 2025",
          ],
        },
      ],
      nota: "Os números diferem porque cada estudo usou um recorte diferente.",
    },
    custo: {
      alvo: "o-que-a-espera-custa",
      titulo: "O que a espera custa?",
      imagem: pendente(
        "foto da demolição na Rua da Guia (454 × 331 no Desktop), crédito e licença; Jornalismo",
      ),
      texto: [
        "O edifício número 88 da Rua da Guia, no Bairro do Recife, passou ",
        negrito(
          "mais de 20 anos abandonado e dez sob monitoramento da Defesa Civil",
        ),
        ", até a ",
        negritoSublinhado("demolição"),
        " começar, em junho de 2022.",
      ],
      pendencia: pendente(
        "Registro da demolição do edifício localizado na Rua da Guia, no Bairro do Recife.\n\nCrédito: a confirmar.",
      ),
    },
  },

  fechamento:
    "Com esse contexto em mãos, siga pela reportagem. A equipe fez uma grande apuração, mas o que mais marca é a memória afetiva que esses espaços guardam para tanta gente. Este é um lugar para registrar algumas dessas lembranças.",

  fontes: {
    rotulo: "Fontes",
    texto:
      'Decreto-Lei nº 25/1937 (Senado Federal); Conjur, "Tombamentos e razoável duração do processo administrativo" (30/09/2023); Diario de Pernambuco, "Casarões seculares do Recife são fonte de história" (2022) e "Esqueletos do Recife" (15/04/2024); Câmara Municipal do Recife (2022); Habitat para a Humanidade, via Folha PE e UnB; Portal de Prefeitura (Defesa Civil, 2025); sentença da Justiça Federal sobre a Tecelagem Parahyba (TRF3); parecer do Iphan sobre o Terreiro Palácio de Ogum e Caboclo Sete Serras.',
  },
};
