//lista dos servicos: cada um vira um card
const servicos = [
  {
    nome: "Tráfego Pago",
    rotulo: "ESTRATÉGIA DE ANÚNCIOS",
    descricao:
      "Anúncios no Google Ads e Meta Ads, do planejamento ao acompanhamento.",
    itens: [
      "Anúncios no Google",
      "Anúncios no Instagram e Facebook",
      "Acompanhamento dos resultados",
    ],
    //o destaque ocupa a linha inteira e eh dividido em duas colunas
    destaque: true,
    estilo:
      "md:col-span-3 md:grid md:grid-cols-[1.2fr_1fr] bg-linear-to-br from-laranja to-[#ffc68c] marker:text-azul",
  },
  {
    nome: "Audiovisual",
    descricao:
      "Vídeos e fotografias para apresentar sua marca nas redes sociais.",
    itens: [
      "Vídeos para redes sociais",
      "Fotografia de produtos e equipe",
      "Roteiro e edição",
    ],
    estilo: "bg-linear-to-br from-azul to-[#9adeff] marker:text-laranja",
  },
  {
    nome: "Social Media",
    descricao:
      "Planejamento e publicação de conteúdo para as redes sociais da sua empresa.",
    itens: [
      "Planejamento de conteúdo",
      "Criação e publicação",
      "Relacionamento com o público",
    ],
    estilo:
      "bg-linear-to-br from-texto to-[#55555a] text-white marker:text-azul",
  },
  {
    nome: "Identidade visual ou rebranding",
    descricao:
      "Criação ou atualização do logotipo, das cores e dos materiais da marca.",
    itens: ["Logotipo", "Cores e tipografia", "Manual da marca"],
    estilo: "bg-white border border-[#e8e7e3] marker:text-laranja",
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="max-w-[1080px] mx-auto px-8 py-18">
      <p className="text-[13px] tracking-[1.35px] font-semibold text-azul before:content-[''] before:inline-block before:w-2 before:h-2 before:rounded-full before:mr-2.5 before:bg-azul after:content-[''] after:inline-block after:w-9 after:h-0.5 after:align-middle after:ml-3 after:bg-azul">
        SERVIÇOS
      </p>
      <h2 className="font-extrabold tracking-tight text-3xl md:text-[38px] leading-[1.1]">
        O que <em className="text-azul not-italic">fazemos</em>
      </h2>
      <p className="text-cinza text-base">
        Planejamento, anúncios, conteúdo e identidade visual para sua marca.
      </p>

      {/*1 coluna no celular, 3 em telas maiores*/}
      <div className="grid gap-5 mt-9 md:grid-cols-3">
        {servicos.map((servico) => (
          <article
            key={servico.nome}
            //hover: o card sobe e inclina um pouco
            className={`flex flex-col rounded-2xl shadow-lg transition duration-200 motion-safe:hover:-translate-y-2.5 motion-safe:hover:-rotate-1 hover:shadow-2xl ${servico.estilo}`}
          >
            {/*parte de cima: titulo e descricao*/}
            <div
              className={`flex flex-col gap-3 p-7 ${servico.destaque ? "justify-center md:p-8" : "pb-3"}`}
            >
              {/*so mostra o rotulo se o servico tiver um*/}
              {servico.rotulo && (
                <p className="text-[10px] font-semibold tracking-[1.35px]">
                  {servico.rotulo}
                </p>
              )}
              <h3
                className={`font-extrabold tracking-tight leading-tight ${servico.destaque ? "text-3xl" : "text-xl"}`}
              >
                {servico.nome}
              </h3>
              <p className="text-sm leading-relaxed">{servico.descricao}</p>
            </div>

            {/*parte de baixo (ou da direita, no destaque): lista e link*/}
            <div
              className={`flex flex-1 flex-col items-start gap-3 px-7 pb-7 ${servico.destaque ? "justify-center pt-4 border-t md:p-8 md:border-t-0 md:border-l border-black/15" : ""}`}
            >
              <ul className="list-disc pl-5 text-sm leading-relaxed">
                {servico.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {/*mt-auto empurra o link para o fim do card*/}
              <a
                href="#contato"
                className={`border-b pb-1 text-sm font-semibold hover:opacity-70 ${servico.destaque ? "" : "mt-auto"}`}
              >
                Quero saber mais
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
