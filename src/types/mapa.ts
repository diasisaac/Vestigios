/**
 * Contrato do "Mapa dos Dados". Os mesmos nomes do componente Marcador de
 * prédio no Figma (`2:1084`), para a troca do mock pelos dados reais não
 * mexer na interface.
 */
export type SituacaoPredio =
  "abandonado" | "em_restauro" | "ocupado" | "demolido";

export interface Coordenada {
  latitude: number;
  longitude: number;
  /** true enquanto o ponto for o centro da rua ou da praça, não o lote. */
  coordenadaAproximada: boolean;
  /** De onde veio o ponto (geocodificação, levantamento, cadastro). */
  origem: string;
}

export type OrgaoPreservacao = "Iphan" | "Fundarpe" | "Prefeitura do Recife";

/**
 * `em_processo` nunca se lê como tombado: o prédio só ganha proteção
 * definitiva quando o processo termina. IEP: Imóvel Especial de Preservação,
 * a proteção municipal.
 */
export type StatusTombamento = "tombado" | "em_processo" | "iep" | "nenhum";

export interface DadosTombamento {
  status: StatusTombamento;
  orgao?: OrgaoPreservacao;
  ano?: number;
}

export interface Predio {
  id: string;
  nome: string;
  localizacao: string;
  /** Mesmo nome da base de bairros da Prefeitura; o script do mapa confere o ponto contra ele. */
  bairro: string;
  coordenada: Coordenada;
  situacao: SituacaoPredio;
  /** O que se sabe da situação atual, com datas. */
  situacaoDetalhe: string;
  tombamento: DadosTombamento;
  /** Complementa o status quando só órgão e ano não bastam. */
  protecaoDetalhe?: string;
  /** Resumo histórico e contexto. */
  resumo: string;
  /** Ano a que a situação se refere (regra editorial 5). */
  anoReferencia: number;
  /** Matéria da reportagem que trata do imóvel. */
  materiaSlug: string;
  /** Âncora dentro da matéria, quando o imóvel não ocupa a matéria inteira. */
  secaoAncora?: string;
  /** Ids registrados em docs/fontes.md que sustentam os atributos. */
  fonteIds: readonly string[];
}

export type NomeEnquadramento = "recife" | "centro";

/** Transformação do viewBox: ponto na tela = ponto × escala + (x, y). */
export interface Enquadramento {
  escala: number;
  x: number;
  y: number;
}

export interface BairroBase {
  nome: string;
  d: string;
  /** Centroide do maior anel do bairro. */
  centro: { x: number; y: number };
  /** [x mínimo, y mínimo, x máximo, y máximo]. */
  caixa: readonly number[];
}

/** Saída de scripts/gerar-mapa-prototipo.mjs, em unidades do viewBox. */
export interface BaseMapa {
  lado: number;
  bairros: readonly BairroBase[];
  /** Corpos d'água de 2 ha ou mais, inclusive o mar. */
  agua: readonly string[];
  pontos: Readonly<Record<string, { x: number; y: number }>>;
  enquadramentos: Readonly<Record<NomeEnquadramento, Enquadramento>>;
}

/**
 * Contagem vira símbolo proporcional e taxa vira coroplético: pintar uma
 * contagem por área faria bairros grandes parecerem piores (Monmonier).
 */
export type TipoIndicador = "contagem" | "taxa";

export type IdIndicador = "semUso" | "taxaSemUso" | "protegidos";

export interface IndicadorBairros {
  id: IdIndicador;
  tipo: TipoIndicador;
  /** Um valor por ano de `anos`, na mesma ordem. */
  valores: Readonly<Record<string, readonly number[]>>;
}

export interface SerieIndicadores {
  anos: readonly number[];
  indicadores: readonly IndicadorBairros[];
}

/** Rótulos de interface do mapa; o conteúdo dos prédios vem em `Predio`. */
export interface TextosMapa {
  aviso: string;
  titulo: string;
  introducao: string;
  rotuloMapa: string;
  rotuloFiltros: string;
  todos: string;
  rotuloEnquadramentos: string;
  enquadramentos: Readonly<Record<NomeEnquadramento, string>>;
  situacoes: Readonly<Record<SituacaoPredio, string>>;
  rotuloAbas: string;
  fichaVazia: string;
  coordenadaAproximada: string;
  campos: {
    situacao: string;
    situacaoAtual: string;
    bairro: string;
    localizacao: string;
    protecao: string;
    sobreProtecao: string;
    resumo: string;
  };
  valores: {
    tombamento: Readonly<Record<StatusTombamento, string>>;
    anoReferencia: string;
  };
  tabela: {
    legenda: string;
    vazia: string;
    predio: string;
  };
  indicadores: Readonly<
    Record<IdIndicador, { nome: string; unidade: string; descricao: string }>
  >;
  rotuloIndicadores: string;
  regraCodificacao: string;
  rotuloAno: string;
  tocar: string;
  pausar: string;
  zoom: { aproximar: string; afastar: string; inicio: string };
  dicaRolagem: string;
  dicaGestos: string;
  mostrarPredios: string;
  legendaPredios: string;
  legendaClasses: string;
  legendaCirculos: string;
  bairrosNaClasse: string;
  bairroVazio: string;
  limparSelecao: string;
  fechar: string;
  posicao: string;
  de: string;
  medianaRecife: string;
  serieTitulo: string;
  ranking: string;
  tabelaBairros: { legenda: string; bairro: string };
}
