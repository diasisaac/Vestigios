import type { ReactNode } from "react";
import type { ConteudoSecaoDados } from "../../types/materias";
import { Container } from "../layout/Container";
import { PendenciaApuracao } from "../ui/PendenciaApuracao";
import { Texto } from "../ui/Texto";

interface SecaoDadosProps {
  conteudo: ConteudoSecaoDados;
  children: ReactNode;
}

export function SecaoDados({ conteudo, children }: SecaoDadosProps) {
  const { alvo, rotulo, titulo, introducao, pendencia } = conteudo;

  return (
    <section id={alvo} className="bg-pagina py-5.5 md:py-12 lg:py-18">
      <Container className="flex flex-col gap-9">
        <header className="flex flex-col gap-2 text-ruina-900 md:gap-3.5">
          <p className="font-ibm-plex-mono text-16 leading-none md:text-22">
            {rotulo}
          </p>
          <h2 className="font-newsreader text-36 leading-subtitulo font-semibold md:text-48">
            {titulo}
          </h2>
          <p className="max-w-174.75 font-public-sans text-16 leading-texto font-medium tracking-texto text-texto-materia md:text-18">
            <Texto valor={introducao} />
          </p>
        </header>
        {children}
        <PendenciaApuracao pendencia={pendencia} className="max-w-174.75" />
      </Container>
    </section>
  );
}
