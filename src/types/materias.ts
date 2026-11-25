import type { Pendente, Texto } from "./content";
import type { ItemNavegacao } from "./pagina-inicial";

export interface BlocoMateria {
  /** Id de âncora do bloco, para links que apontam para um trecho da matéria. */
  alvo?: string;
  subtitulo?: Texto;
  paragrafos: readonly Texto[];
}

export interface ConteudoMateria {
  alvo: string;
  rotulo: string;
  titulo: Texto;
  blocos: readonly BlocoMateria[];
  verNoMapa?: ItemNavegacao;
  fontes?: { rotulo: string; texto: string };
}

export interface ConteudoSecaoEntrevistas {
  alvo: string;
  rotulo: string;
  titulo: string;
  pendencia: Pendente;
}

export interface ConteudoSecaoDados {
  alvo: string;
  rotulo: string;
  titulo: string;
  introducao: Texto;
  pendencia: Pendente;
}

export interface ConteudoSecaoMapa {
  titulo: string;
  introducao: string;
  lerMateria: string;
}
