import type { Vaga } from "@/types";

export default function UpdatedAt({data}: {data: Vaga[]}) {
  return (
    <div className="font-semibold flex flex-col">
      <div className="">
        Atualizado em:{" "}
        {data.length > 0
          ? new Date(data[0].data_exp).toLocaleDateString("pt-BR") + " às " + new Date(data[0].data_exp).toLocaleTimeString("pt-BR", {hour: '2-digit', minute: '2-digit'}) + "*"
          : ""}
      </div>
      <span className="text-red-600 text-md font-semibold transition-colors py-4">
        *O painel é atualizado diariamente conforme a data indicada. Se uma vaga
        exibir uma data anterior, ela pode estar vencida. Para confirmar a
        disponibilidade ou tirar dúvidas, fale com o SINE pelo atendimento da
        CIDA ou consulte a lista oficial na{" "}
        <a
          href="https://web.arapiraca.al.gov.br/tipo-de-arquivo/vagas-do-sine/"
          target="_blank"
          className="text-blue-600 hover:text-blue-800 transition-colors underline"
        >
          lista de vagas em PDF
        </a>.
      </span>
    </div>
  )
}
