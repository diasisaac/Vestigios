import type {
  ConteudoSecaoDados,
  ConteudoSecaoEntrevistas,
  ConteudoSecaoMapa,
} from "../types/materias";
import { pendente } from "./pendente";

export const secaoDados: ConteudoSecaoDados = {
  alvo: "o-problema",
  rotulo: "O problema",
  titulo: "Dados que dialogam com as matérias",
  introducao:
    "Aqui, vamos apresentar e analisar dados primários já levantados sobre a temática, destacando números reais e informações que ajudem a contextualizar o problema.",
  pendencia: pendente(
    "base de dados primários levantada pelo Jornalismo (pasta “Dados que dialogam com as matérias”); os infográficos abaixo usam só os números que constam nos textos oficiais; Jornalismo envia a base e Computação refaz os infográficos",
  ),
};

export const secaoMapa: ConteudoSecaoMapa = {
  titulo: "Mapa dos Dados",
  introducao:
    "Os imóveis tratados nesta reportagem, com a situação de cada um.",
  lerMateria: "Ler a matéria",
};

export const secaoEntrevistasOficiais: ConteudoSecaoEntrevistas = {
  alvo: "entrevistas-oficiais",
  rotulo: "Entrevistas",
  titulo: "Entrevistas oficiais",
  pendencia: pendente(
    "entrevistas com fontes oficiais, editadas e liberadas para publicação (o roteiro traz só o link da pasta); Jornalismo",
  ),
};

export const secaoDepoimentos: ConteudoSecaoEntrevistas = {
  alvo: "depoimentos",
  rotulo: "Depoimentos",
  titulo: "Entrevistas e depoimentos",
  pendencia: pendente(
    "entrevistas sobre o Valdemar de Oliveira, em formato de mini-matérias ou perfis, e relatos coletados no Instagram, com autorização de uso e identidades definidas; Jornalismo",
  ),
};
