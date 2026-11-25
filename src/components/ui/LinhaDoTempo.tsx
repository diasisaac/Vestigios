import { rotuloFonteInfografico } from "../../content/infograficos";
import type { InfograficoLinhaDoTempo } from "../../types/infograficos";
import { Texto } from "./Texto";

interface LinhaDoTempoProps {
  dados: InfograficoLinhaDoTempo;
}

/** Os anos aparecem em ordem, sem escala proporcional: o texto da descrição avisa. */
export function LinhaDoTempo({ dados }: LinhaDoTempoProps) {
  const { id, titulo, descricao, trilhas, nota, fonte } = dados;
  const rotuloFonte = `${rotuloFonteInfografico}: `;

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
      <p className="font-public-sans text-16 leading-texto tracking-texto text-tinta-600">
        {descricao}
      </p>
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
        {trilhas.map((trilha) => (
          <div key={trilha.nome} className="flex flex-col gap-3">
            <h3 className="font-ibm-plex-mono text-18 leading-texto font-semibold tracking-texto text-ferrugem-600">
              {trilha.nome}
            </h3>
            <ol className="flex flex-col gap-3 border-l-2 border-ferrugem-600 pl-4">
              {trilha.eventos.map((evento) => (
                <li key={evento.ano} className="flex flex-col">
                  <span className="font-ibm-plex-mono text-16 leading-texto font-bold tracking-texto text-tinta-600">
                    {evento.ano}
                  </span>
                  <span className="font-public-sans text-16 leading-texto tracking-texto text-tinta-600">
                    {evento.texto}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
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
