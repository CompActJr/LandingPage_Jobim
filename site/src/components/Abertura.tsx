export default function Abertura() {
  return (
    //id permite que um link "#inicio" role a pagina ate aqui
    <section
      id="inicio"
      className="text-center min-h-screen flex flex-col justify-center gap-6"
    >
      <span className="text-base font-medium text-cinza">
        Agência de publicidade em Santa Maria
      </span>
      <h1 className="text-8xl font-extrabold leading-none tracking-tight">
        Ideias que movem{' '}
        <em className="text-laranja block not-italic">marcas.</em>
      </h1>
      <p className="text-xl">
        Estratégia e criatividade para a sua empresa crescer.
      </p>
      <div className="flex justify-center gap-12 font-semibold text-base">
        <a
          href="#contato"
          className="bg-black text-white px-6 py-3 rounded-lg "
        >
          Vamos conversar
        </a>
        <a href="#portfolio" className="px-6 py-3">
          Ver projetos
        </a>
      </div>
    </section>
  );
}
