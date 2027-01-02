//link do whatsapp (numero com 55 + DDD)
const whatsapp = "https://wa.me/5555997273848";

//endereco usado no mapa
const endereco = "Rua Pinheiro Machado, 2380, Santa Maria, RS";

export default function Contato() {
  return (
    //id="contato" faz o botao "Vamos conversar" rolar ate aqui
    <section id="contato" className="max-w-[1080px] mx-auto px-4 py-10">
      {/*bloco laranja: 1 coluna no celular, 2 em telas maiores*/}
      <div className="grid items-center gap-8 rounded-[28px] bg-laranja px-5 py-8 shadow-xl md:grid-cols-[1fr_1.1fr] md:gap-14 md:rounded-[40px] md:px-12 md:py-14">
        <div className="flex flex-col items-start gap-4">
          <p className="text-[13px] tracking-[1.35px] font-semibold text-texto before:content-[''] before:inline-block before:w-2 before:h-2 before:rounded-full before:mr-2.5 before:bg-texto after:content-[''] after:inline-block after:w-9 after:h-0.5 after:align-middle after:ml-3 after:bg-texto">
            CONTATO E LOCALIZAÇÃO
          </p>
          <h2 className="font-extrabold tracking-tight text-3xl md:text-[38px] leading-[1.1]">
            Vamos conversar?
          </h2>
          <p className="text-base">
            Conte sobre seu projeto. A gente conversa sobre os próximos passos.
          </p>
          {/*target="_blank" abre em outra aba*/}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-texto px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-texto"
          >
            Chamar no WhatsApp
          </a>
        </div>

        {/*mapa do google incorporado*/}
        <iframe
          title="Mapa com a localização da Jobim Digital"
          src={`https://www.google.com/maps?q=${encodeURIComponent(endereco)}&output=embed`}
          loading="lazy"
          className="w-full aspect-[4/3] md:aspect-[632/386] rounded-xl border-0 bg-white"
        />
      </div>
    </section>
  );
}
