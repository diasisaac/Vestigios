import type { ReactNode } from "react";
import type { ConteudoMateria } from "../../types/materias";
import { Container } from "../layout/Container";
import { Botao } from "../ui/Botao";
import { Texto } from "../ui/Texto";

interface MateriaProps {
  conteudo: ConteudoMateria;
  children?: ReactNode;
}

export function Materia({ conteudo, children }: MateriaProps) {
  const { alvo, rotulo, titulo, blocos, verNoMapa, fontes } = conteudo;
  const rotuloFontes = fontes ? `${fontes.rotulo}: ` : "";

  return (
    <section id={alvo} className="bg-pagina py-5.5 md:py-12 lg:py-18">
      <Container>
        <header className="flex flex-col items-start gap-2 text-ruina-900 md:gap-3.5">
          <p className="font-ibm-plex-mono text-16 leading-none md:text-22">
            {rotulo}
          </p>
          <h2 className="font-newsreader text-36 leading-subtitulo font-semibold md:text-48">
            <Texto valor={titulo} />
          </h2>
          {verNoMapa ? (
            <Botao tema="A" rotulo={verNoMapa.rotulo} alvo={verNoMapa.alvo} />
          ) : null}
        </header>
        <div className="flex flex-col gap-10 py-5">
          {blocos.map((bloco, indice) => (
            <div key={indice} id={bloco.alvo} className="flex flex-col gap-4">
              {bloco.subtitulo ? (
                <h3 className="font-newsreader text-28 leading-subtitulo font-medium tracking-titulo text-ruina-900 md:text-36 lg:text-40">
                  <Texto valor={bloco.subtitulo} />
                </h3>
              ) : null}
              {bloco.paragrafos.map((paragrafo, i) => (
                <p
                  key={i}
                  className="font-public-sans text-16 leading-texto font-medium tracking-texto text-texto-materia md:text-18"
                >
                  <Texto valor={paragrafo} />
                </p>
              ))}
            </div>
          ))}
        </div>
        {children}
        {fontes ? (
          <p className="mt-6 border-t border-ruina-400 pt-4 font-ibm-plex-mono text-14 leading-texto tracking-texto text-texto-materia">
            <strong className="font-bold">{rotuloFontes}</strong>
            {fontes.texto}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
