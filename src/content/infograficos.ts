import type {
  InfograficoBarras,
  InfograficoLinhaDoTempo,
} from "../types/infograficos";
import { provisorio } from "./pendente";

export const rotuloFonteInfografico = "Fonte";
export const rotuloTabelaInfografico = "Dados do infográfico";
export const cabecalhosTabelaBarras = ["Item", "Valor"] as const;

export const infograficoFila: InfograficoBarras = {
  id: "infografico-fila",
  titulo: "Quanto pode durar a análise de um tombamento",
  descricao:
    "Gráfico de barras com dois casos: cerca de 23 anos de tramitação em São Paulo e 18 anos de espera de um terreiro na Bahia. As barras partem do zero e usam a mesma escala.",
  unidade: "anos",
  barras: [
    {
      rotulo: "Processo em São Paulo, em tramitação",
      valor: 23,
      valorTexto: "cerca de 23 anos",
    },
    {
      rotulo: "Terreiro na Bahia, até o resultado",
      valor: 18,
      valorTexto: "18 anos",
    },
  ],
  nota: "Para o Recife, a equipe não encontrou um prazo médio oficial: o decreto fixa prazos curtos para cada etapa, mas não limita a duração total.",
  fonte:
    "sentença da Justiça Federal sobre a Tecelagem Parahyba (TRF3); parecer do Iphan sobre o Terreiro Palácio de Ogum e Caboclo Sete Serras; Conjur (30/09/2023).",
};

export const infograficoTresPredios: InfograficoLinhaDoTempo = {
  id: "infografico-tres-predios",
  titulo: "Três prédios, três linhas do tempo",
  descricao:
    "Datas principais do Teatro Valdemar de Oliveira, do Casarão da Várzea e da Igreja de São José do Ribamar, em ordem cronológica. Os intervalos entre os anos não estão em escala.",
  trilhas: [
    {
      nome: "Teatro Valdemar de Oliveira",
      eventos: [
        { ano: "1971", texto: "Inauguração, com o nome de Nosso Teatro." },
        { ano: "1980", texto: "Primeiro incêndio, em 19 de outubro." },
        { ano: "1982", texto: "Reinauguração depois da reconstrução." },
        { ano: "2015", texto: "Fecha as portas para revitalização." },
        { ano: "2020", texto: "Fecha de novo, com a pandemia de Covid-19." },
        { ano: "2024", texto: "Segundo incêndio, em 7 de fevereiro." },
        {
          ano: "2026",
          texto: "Defesa Civil aponta alto risco de desabamento.",
        },
      ],
    },
    {
      nome: "Casarão da Várzea",
      eventos: [
        { ano: "1905", texto: "Inauguração da Villa Therezinha." },
        {
          ano: "1944",
          texto: "Passa a abrigar o Hospital Odontológico Magitot.",
        },
        { ano: "1992", texto: "Incêndio compromete parte da estrutura." },
        {
          ano: "2015",
          texto: "Reconhecido como Imóvel Especial de Preservação.",
        },
        { ano: "2016", texto: "Prefeitura interdita o imóvel." },
        {
          ano: "2020",
          texto: "Justiça determina a restauração, em ação do MPPE.",
        },
        { ano: "2025", texto: "Prefeitura isola a área com tapumes." },
      ],
    },
    {
      nome: "Igreja de São José do Ribamar",
      eventos: [
        { ano: "1752", texto: "Lançamento da pedra fundamental." },
        {
          ano: "1844",
          texto: "Designada matriz da nova freguesia, de forma provisória.",
        },
        {
          ano: "1896",
          texto: "Reabre depois de três anos de reformas internas.",
        },
        { ano: "1980", texto: "Tombada pelo Iphan." },
        { ano: "2019", texto: "Visitações interrompidas." },
        {
          ano: "2026",
          texto: "Restauração, com investimento de cerca de R$ 971 mil.",
        },
      ],
    },
  ],
  nota: "Datas conforme os textos de cada matéria.",
  fonte: "textos oficiais da reportagem, sobre cada um dos três prédios.",
};

export const infograficoPopulacao: InfograficoBarras = {
  id: "infografico-populacao",
  titulo: "Moradores na área central do Recife",
  descricao:
    "Gráfico de barras com a população da área central, cerca de 23 mil moradores, e a estimativa da gestão municipal de 30 mil para os próximos cinco anos. As barras partem do zero e usam a mesma escala.",
  unidade: "mil moradores",
  barras: [
    {
      rotulo: "População da área central hoje",
      valor: 23,
      valorTexto: "cerca de 23 mil",
    },
    {
      rotulo: "Estimativa da gestão para os próximos cinco anos",
      valor: 30,
      valorTexto: "30 mil",
    },
  ],
  nota: provisorio(
    "A segunda barra é uma estimativa da gestão municipal, não um dado medido.",
    "ano de referência da população atual (regra editorial 5); Jornalismo informa",
  ),
  fonte: "pesquisador da Prefeitura do Recife, entrevistado pela equipe.",
};
