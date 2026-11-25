import type { SituacaoPredio } from "../../types/mapa";
import { COR_SITUACAO } from "./MarcadorPredio";

export interface CampoFicha {
  rotulo: string;
  valor: string;
}

interface FichaPredioProps {
  id: string;
  /** Sem aba (ficha avulsa), o painel não leva o papel de tabpanel. */
  abaId?: string;
  nome: string;
  situacao: SituacaoPredio;
  rotuloSituacao: string;
  rotuloSituacaoAtual: string;
  situacaoAtual: string;
  campos: readonly CampoFicha[];
  rotuloResumo: string;
  resumo: string;
  notas: readonly string[];
  acao?: { rotulo: string; href: string };
}

export function FichaPredio({
  id,
  abaId,
  nome,
  situacao,
  rotuloSituacao,
  rotuloSituacaoAtual,
  situacaoAtual,
  campos,
  rotuloResumo,
  resumo,
  notas,
  acao,
}: FichaPredioProps) {
  return (
    <div
      id={id}
      role={abaId ? "tabpanel" : undefined}
      aria-labelledby={abaId}
      className="bg-superficie p-espaco-5"
    >
      <h2 className="pr-espaco-6 font-space-grotesk text-28 leading-mapa-ficha font-bold">
        {nome}
      </h2>
      <p className="mt-espaco-3 inline-flex items-center gap-espaco-2 font-space-grotesk text-15 leading-mapa-corpo">
        <span
          aria-hidden
          className={`size-4.5 rounded-raio-cheio border-2 border-noite-900 ${COR_SITUACAO[situacao]}`}
        />
        {rotuloSituacao}
      </p>
      <h3 className="mt-espaco-4 font-space-grotesk text-15 leading-mapa-corpo text-texto-suave">
        {rotuloSituacaoAtual}
      </h3>
      <p className="font-space-grotesk text-15 leading-mapa-corpo">
        {situacaoAtual}
      </p>
      <dl className="mt-espaco-5 grid gap-y-espaco-3 font-space-grotesk text-15 leading-mapa-corpo">
        {campos.map((campo) => (
          <div key={campo.rotulo}>
            <dt className="text-texto-suave">{campo.rotulo}</dt>
            <dd>{campo.valor}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-espaco-5 font-space-grotesk text-15 leading-mapa-corpo text-texto-suave">
        {rotuloResumo}
      </h3>
      <p className="font-space-grotesk text-15 leading-mapa-corpo">{resumo}</p>
      {notas.map((nota) => (
        <p
          key={nota}
          className="mt-espaco-3 font-ibm-plex-mono text-12 leading-apuracao text-texto-suave"
        >
          {nota}
        </p>
      ))}
      {acao && (
        <a
          href={acao.href}
          className="mt-espaco-4 inline-flex min-h-11 items-center bg-terra-900 px-espaco-4 font-space-grotesk text-15 leading-mapa-corpo text-fundo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
        >
          {acao.rotulo}
        </a>
      )}
    </div>
  );
}
