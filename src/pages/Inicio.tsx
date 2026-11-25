import { lazy, Suspense } from "react";
import { Navbar } from "../components/layout/Navbar";
import { GuiaDeLeitura } from "../components/sections/GuiaDeLeitura";
import { HeroSection } from "../components/sections/HeroSection";
import { Materia } from "../components/sections/Materia";
import { PrimeiraMateria } from "../components/sections/PrimeiraMateria";
import { Quebra } from "../components/sections/Quebra";
import { SecaoDados } from "../components/sections/SecaoDados";
import { SecaoEntrevistas } from "../components/sections/SecaoEntrevistas";
import { InfograficoBarras } from "../components/ui/InfograficoBarras";
import { LinhaDoTempo } from "../components/ui/LinhaDoTempo";
import {
  infograficoFila,
  infograficoPopulacao,
  infograficoTresPredios,
} from "../content/infograficos";
import { prediosOficiais } from "../content/mapa-predios";
import { textosMapa } from "../content/mapa-textos";
import {
  materiaCasarao,
  materiaFuturo,
  materiaQuemPodeAgir,
  materiaRibamar,
  materiaValdemar,
} from "../content/materias";
import {
  guia,
  hero,
  navegacao,
  primeiraMateria,
  quebra,
  rotuloNavegacao,
} from "../content/pagina-inicial";
import {
  secaoDados,
  secaoDepoimentos,
  secaoEntrevistasOficiais,
  secaoMapa,
} from "../content/secoes";

// O mapa carrega a base geográfica dos 94 bairros: fica fora do pacote inicial.
const MapaOficial = lazy(() =>
  import("../components/sections/MapaOficial").then((modulo) => ({
    default: modulo.MapaOficial,
  })),
);

export function Inicio() {
  return (
    <div className="relative bg-pagina">
      <Navbar rotulo={rotuloNavegacao} itens={navegacao} />
      <main>
        <HeroSection conteudo={hero} />
        <PrimeiraMateria conteudo={primeiraMateria} />
        <Quebra conteudo={quebra} />
        <GuiaDeLeitura conteudo={guia} />
        <SecaoDados conteudo={secaoDados}>
          <InfograficoBarras dados={infograficoFila} />
          <LinhaDoTempo dados={infograficoTresPredios} />
        </SecaoDados>
        <Suspense
          fallback={
            <section
              id="mapa-dos-dados"
              data-tema="c"
              className="h-dvh bg-fundo"
            />
          }
        >
          <MapaOficial
            predios={prediosOficiais}
            textos={textosMapa}
            secao={secaoMapa}
          />
        </Suspense>
        <SecaoEntrevistas conteudo={secaoEntrevistasOficiais} />
        <Materia conteudo={materiaValdemar} />
        <Materia conteudo={materiaCasarao} />
        <Materia conteudo={materiaRibamar} />
        <SecaoEntrevistas conteudo={secaoDepoimentos} />
        <Materia conteudo={materiaQuemPodeAgir}>
          <InfograficoBarras dados={infograficoPopulacao} />
        </Materia>
        <Materia conteudo={materiaFuturo} />
      </main>
    </div>
  );
}
