import type { ConteudoSecaoEntrevistas } from "../../types/materias";
import { Container } from "../layout/Container";
import { PendenciaApuracao } from "../ui/PendenciaApuracao";

interface SecaoEntrevistasProps {
  conteudo: ConteudoSecaoEntrevistas;
}

export function SecaoEntrevistas({ conteudo }: SecaoEntrevistasProps) {
  const { alvo, rotulo, titulo, pendencia } = conteudo;

  return (
    <section id={alvo} className="bg-pagina py-5.5 md:py-12 lg:py-18">
      <Container className="flex flex-col gap-5">
        <header className="flex flex-col gap-2 text-ruina-900 md:gap-3.5">
          <p className="font-ibm-plex-mono text-16 leading-none md:text-22">
            {rotulo}
          </p>
          <h2 className="font-newsreader text-36 leading-subtitulo font-semibold md:text-48">
            {titulo}
          </h2>
        </header>
        <PendenciaApuracao pendencia={pendencia} className="max-w-174.75" />
      </Container>
    </section>
  );
}
