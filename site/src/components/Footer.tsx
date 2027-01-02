//links das secoes da pagina
const secoes = [
  { nome: "Quem somos", link: "#quem-somos" },
  { nome: "Serviços", link: "#servicos" },
  { nome: "Portfólio", link: "#portfolio" },
  { nome: "Contato e localização", link: "#contato" },
];

//contatos: icone eh o desenho (svg) de cada um
const contatos = [
  {
    texto: "contato@jobimdigital.com",
    link: "mailto:contato@jobimdigital.com",
    icone: "M3 5h18v14H3zM3 7l9 6 9-6",
  },
  {
    texto: "@jobimdigital",
    link: "https://instagram.com/jobimdigital",
    icone:
      "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01",
  },
  {
    texto: "linktr.ee/jobimdigital",
    link: "https://linktr.ee/jobimdigital",
    icone:
      "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  },
  {
    texto: "Rua Pinheiro Machado, 2380, 508 B., Santa Maria, RS",
    link: "https://maps.google.com/?q=Rua+Pinheiro+Machado,+2380,+Santa+Maria,+RS",
    icone:
      "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-[#a8a8a5] text-xs">
      <div className="max-w-[1080px] mx-auto px-8 pt-12 pb-5">
        {/*1 coluna no celular, 3 em telas maiores*/}
        <div className="grid gap-6 pb-7 md:grid-cols-[1.3fr_0.8fr_1.3fr] md:gap-10">
          <div>
            {/*logo: clicar volta para o topo*/}
            <a href="#inicio" className="text-lg font-extrabold text-white">
              <i className="mr-2 inline-grid size-[26px] place-items-center rounded-md bg-laranja not-italic text-texto">
                J
              </i>
              jobim<span className="text-laranja">digital</span>
            </a>
            <p className="mt-2">
              Publicidade, conteúdo e design em Santa Maria, RS.
            </p>
          </div>

          <nav aria-label="Seções da página">
            <ul className="grid justify-start gap-2 text-[13px] text-white">
              {secoes.map((secao) => (
                <li key={secao.link}>
                  <a href={secao.link} className="hover:text-laranja">
                    {secao.nome}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="grid content-start gap-2">
            {contatos.map((contato) => (
              <li key={contato.link} className="flex items-center gap-1.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-3.5 flex-none fill-none stroke-laranja stroke-[1.7]"
                >
                  <path d={contato.icone} />
                </svg>
                <a
                  href={contato.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-laranja"
                >
                  {contato.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/10 pt-4 text-[11px] text-[#858582]">
          <span>© 2026 Jobim Digital</span>
          <span>CNPJ: 69.156.219/0001-80</span>
          <span>Desenvolvido por CompAct Jr.</span>
        </div>
      </div>
    </footer>
  );
}
