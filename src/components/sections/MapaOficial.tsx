import { domAnimation, LazyMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useVistaMapa } from "../../hooks/useVistaMapa";
import baseMapa from "../../prototipo/mapa-base.json";
import type { ConteudoSecaoMapa } from "../../types/materias";
import type {
  BaseMapa,
  DadosTombamento,
  Predio,
  SituacaoPredio,
  TextosMapa,
} from "../../types/mapa";
import { Container } from "../layout/Container";
import { FichaPredio, type CampoFicha } from "../ui/FichaPredio";
import { LegendaSituacao } from "../ui/LegendaSituacao";
import { MapaInterativo, type CartaoMapa } from "../ui/MapaInterativo";
import { TabelaPredios } from "../ui/TabelaPredios";

interface MapaOficialProps {
  predios: readonly Predio[];
  textos: TextosMapa;
  secao: ConteudoSecaoMapa;
}

const base: BaseMapa = baseMapa;

const SITUACOES: readonly SituacaoPredio[] = [
  "abandonado",
  "em_restauro",
  "ocupado",
  "demolido",
];
const K_MAXIMO = 14;
// Com os cinco pontos no quadro, o mapa abre no Centro e ainda mostra a Várzea.
const OCUPACAO_INICIAL = 0.6;
const PAINEL =
  "absolute z-10 bg-superficie p-espaco-4 shadow-cartao font-space-grotesk";

/** Em `em_processo` o ano não entra: o prédio ainda não tem proteção definitiva. */
function descreverProtecao(tombamento: DadosTombamento, textos: TextosMapa) {
  const partes = [textos.valores.tombamento[tombamento.status]];
  if (tombamento.orgao) partes.push(tombamento.orgao);
  if (tombamento.ano !== undefined && tombamento.status !== "em_processo")
    partes.push(String(tombamento.ano));
  return partes.join(" · ");
}

function campos(predio: Predio, textos: TextosMapa): CampoFicha[] {
  const { campos: rotulos } = textos;
  const lista: CampoFicha[] = [
    { rotulo: rotulos.bairro, valor: predio.bairro },
    { rotulo: rotulos.localizacao, valor: predio.localizacao },
    {
      rotulo: rotulos.protecao,
      valor: descreverProtecao(predio.tombamento, textos),
    },
  ];
  if (predio.protecaoDetalhe)
    lista.push({
      rotulo: rotulos.sobreProtecao,
      valor: predio.protecaoDetalhe,
    });
  return lista;
}

function caixaDosPontos(ids: readonly string[]) {
  const pontos = ids.flatMap((id) => {
    const ponto = base.pontos[id];
    return ponto ? [ponto] : [];
  });
  if (pontos.length === 0) return null;
  const xs = pontos.map((p) => p.x);
  const ys = pontos.map((p) => p.y);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

export function MapaOficial({ predios, textos, secao }: MapaOficialProps) {
  const [predioSelecionado, setPredioSelecionado] = useState<string | null>(
    null,
  );
  const enquadrado = useRef(false);

  const controle = useVistaMapa({
    lado: base.lado,
    kMaximo: K_MAXIMO,
    onToque: () => {
      setPredioSelecionado(null);
    },
  });
  const { tamanho, enquadrar } = controle;

  useEffect(() => {
    if (enquadrado.current || tamanho.w === 0 || tamanho.h === 0) return;
    const caixa = caixaDosPontos(predios.map((p) => p.id));
    if (!caixa) return;
    enquadrado.current = true;
    enquadrar(caixa, OCUPACAO_INICIAL);
  }, [tamanho.w, tamanho.h, enquadrar, predios]);

  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") setPredioSelecionado(null);
    }
    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  function selecionarPredio(id: string) {
    setPredioSelecionado(id === predioSelecionado ? null : id);
  }

  const predio = predios.find((p) => p.id === predioSelecionado);
  const ponto = predio ? base.pontos[predio.id] : undefined;

  let cartao: CartaoMapa | null = null;
  if (predio && ponto) {
    cartao = {
      chave: `predio-${predio.id}`,
      ancora: ponto,
      rotulo: predio.nome,
      conteudo: (
        <FichaPredio
          id="ficha-predio"
          nome={predio.nome}
          situacao={predio.situacao}
          rotuloSituacao={textos.situacoes[predio.situacao]}
          rotuloSituacaoAtual={textos.campos.situacaoAtual}
          situacaoAtual={predio.situacaoDetalhe}
          campos={campos(predio, textos)}
          rotuloResumo={textos.campos.resumo}
          resumo={predio.resumo}
          notas={[
            `${textos.valores.anoReferencia} ${String(predio.anoReferencia)}`,
            ...(predio.coordenada.coordenadaAproximada
              ? [textos.coordenadaAproximada]
              : []),
          ]}
          acao={{
            rotulo: secao.lerMateria,
            href: `#${predio.secaoAncora ?? predio.materiaSlug}`,
          }}
        />
      ),
    };
  }

  return (
    <section
      id="mapa-dos-dados"
      aria-labelledby="titulo-mapa"
      data-tema="c"
      className="bg-pagina text-texto"
    >
      {/* `m.*` com domAnimation: o componente motion completo pesa ~30 KB gzip a mais. */}
      <LazyMotion features={domAnimation} strict>
        <div className="h-dvh w-full">
          <MapaInterativo
            base={base}
            controle={controle}
            preenchimentos={{}}
            circulos={null}
            bairroSelecionado={null}
            bairroRealcado={null}
            onRealcar={() => undefined}
            dica={(nome) => <strong className="block text-15">{nome}</strong>}
            pontos={predios.map((p) => ({
              id: p.id,
              situacao: p.situacao,
              rotulo: `${p.nome}, ${textos.situacoes[p.situacao]}`,
            }))}
            predioSelecionado={predioSelecionado}
            onSelecionarPredio={selecionarPredio}
            cartao={cartao}
            onFecharCartao={() => {
              setPredioSelecionado(null);
            }}
            rotulo={textos.rotuloMapa}
            textos={{
              ...textos.zoom,
              dicaRolagem: textos.dicaRolagem,
              fechar: textos.fechar,
            }}
          >
            <div
              data-sobreposicao
              className={`${PAINEL} top-espaco-3 right-espaco-3 left-espaco-3 md:right-auto md:w-md`}
            >
              <h2
                id="titulo-mapa"
                className="text-28 leading-mapa-titulo font-bold"
              >
                {secao.titulo}
              </h2>
              <p className="mt-espaco-1 text-15 leading-mapa-corpo text-texto-suave">
                {secao.introducao}
              </p>
            </div>
            <div
              data-sobreposicao
              className={`${PAINEL} bottom-espaco-3 left-espaco-3 max-w-xs`}
            >
              <p className="text-14 leading-apuracao text-texto-suave">
                {textos.legendaPredios}
              </p>
              <div className="mt-espaco-1">
                <LegendaSituacao
                  itens={SITUACOES.map((situacao) => ({
                    situacao,
                    rotulo: textos.situacoes[situacao],
                  }))}
                />
              </div>
            </div>
          </MapaInterativo>
        </div>
      </LazyMotion>

      <Container className="flex flex-col gap-espaco-6 py-espaco-8">
        <p className="max-w-2xl font-space-grotesk text-15 leading-mapa-corpo text-texto-suave">
          {textos.dicaGestos}
        </p>
        <TabelaPredios
          legenda={textos.tabela.legenda}
          cabecalhos={[
            textos.tabela.predio,
            textos.campos.situacao,
            textos.campos.bairro,
            textos.campos.localizacao,
            textos.campos.protecao,
          ]}
          linhas={predios.map((p) => ({
            id: p.id,
            nome: p.nome,
            valores: [
              textos.situacoes[p.situacao],
              p.bairro,
              p.localizacao,
              descreverProtecao(p.tombamento, textos),
            ],
          }))}
          vazia={textos.tabela.vazia}
          selecionadoId={predioSelecionado}
          onSelecionar={selecionarPredio}
        />
      </Container>
    </section>
  );
}
