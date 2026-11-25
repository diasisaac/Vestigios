import type { Texto } from "./content";

export interface BarraInfografico {
  rotulo: string;
  valor: number;
  /** Como o valor aparece na tela e na tabela de leitura. */
  valorTexto: string;
}

export interface InfograficoBarras {
  id: string;
  titulo: string;
  /** Lê o infográfico em palavras, para quem não vê as barras. */
  descricao: string;
  unidade: string;
  barras: readonly BarraInfografico[];
  nota?: Texto;
  fonte: string;
}

export interface EventoLinhaDoTempo {
  ano: string;
  texto: string;
}

export interface TrilhaLinhaDoTempo {
  nome: string;
  eventos: readonly EventoLinhaDoTempo[];
}

export interface InfograficoLinhaDoTempo {
  id: string;
  titulo: string;
  descricao: string;
  trilhas: readonly TrilhaLinhaDoTempo[];
  nota?: Texto;
  fonte: string;
}
