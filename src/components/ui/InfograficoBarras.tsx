import {
  rotuloFonteInfografico,
  rotuloTabelaInfografico,
  cabecalhosTabelaBarras,
} from "../../content/infograficos";
import type {
  BarraInfografico,
  InfograficoBarras as InfograficoBarrasConteudo,
} from "../../types/infograficos";
import { Texto } from "./Texto";

interface InfograficoBarrasProps {
  dados: InfograficoBarrasConteudo;
}

/** As barras partem do zero e dividem a mesma escala, para a diferença não parecer maior que é. */
export function InfograficoBarras({ dados }: InfograficoBarrasProps) {
  const { id, titulo, descricao, unidade, barras, nota, fonte } = dados;
  const maximo = Math.max(...barras.map((barra) => barra.valor), 1);
  const rotuloFonte = `${rotuloFonteInfografico}: `;
  const valorComUnidade = (barra: BarraInfografico) =>
    `${barra.valorTexto} (${unidade})`;

  return (
    <figure
      aria-labelledby={id}
      className="flex flex-col gap-5 bg-papel-100 p-5 md:p-8"
    >
      <figcaption
        id={id}
        className="font-work-sans text-22 leading-texto font-bold tracking-texto text-tinta-600 lg:text-25"
      >
        {titulo}
      </figcaption>
      <p className="sr-only">{descricao}</p>
      <ul aria-hidden className="flex flex-col gap-5">
        {barras.map((barra) => (
          <li key={barra.rotulo} className="flex flex-col gap-2">
            <p className="font-public-sans text-16 leading-texto tracking-texto text-tinta-600 md:text-18">
              {barra.rotulo}
            </p>
            <div className="flex items-center gap-3">
              <div className="h-8 grow bg-papel-200">
                <div
                  className="h-full bg-ferrugem-600"
                  style={{ width: `${String((barra.valor / maximo) * 100)}%` }}
                />
              </div>
              <p className="w-32 shrink-0 font-ibm-plex-mono text-16 leading-none font-semibold tracking-texto text-ferrugem-600 md:w-40 md:text-18">
                {barra.valorTexto}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <table className="sr-only">
        <caption>{rotuloTabelaInfografico}</caption>
        <thead>
          <tr>
            {cabecalhosTabelaBarras.map((cabecalho) => (
              <th key={cabecalho} scope="col">
                {cabecalho}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {barras.map((barra) => (
            <tr key={barra.rotulo}>
              <th scope="row">{barra.rotulo}</th>
              <td>{valorComUnidade(barra)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {nota ? (
        <p className="font-public-sans text-16 leading-texto tracking-texto text-tinta-600">
          <Texto valor={nota} />
        </p>
      ) : null}
      <p className="font-ibm-plex-mono text-14 leading-texto tracking-texto text-texto-materia">
        <strong className="font-bold">{rotuloFonte}</strong>
        {fonte}
      </p>
    </figure>
  );
}
