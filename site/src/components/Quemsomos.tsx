export default function QuemSomos() {
  return (
    <section id="quem-somos" className="grid gap-16 py-20 md:grid-cols-2 items-center max-w-[1080px] mx-auto px-8">
      <div className="bg-azul aspect-[4/3] rounded-2xl"></div>
      <div>
        {/*foto da equipe vai aqui quando eles mandarem*/}
        <p className="text-[13px] tracking-[1.35px] font-semibold text-laranja before:content-[''] before:inline-block before:w-2 before:h-2 before:rounded-full before:mr-2.5 before:bg-laranja after:content-[''] after:inline-block after:w-9 after:h-0.5 after:align-middle after:ml-3 after:bg-laranja ">
          QUEM SOMOS
        </p>
        <h2 className="font-extrabold tracking-tight text-3xl md:text-[38px] leading-[1.1]">
          Criatividade local.{' '}
          <em className="block text-laranja not-italic">Olhar que vai além.</em>
        </h2>
        <p className="py-2 text-cinza text-[15px]">
          A Jobim é uma agência de publicidade criada em Santa Maria, fundada em
          2021 por Henrique Jobim, publicitário pela UFN. Surgiu de um projeto
          universitário que virou negócio, com um objetivo claro: fazer marcas
          crescerem de verdade através da comunicação.
        </p>
      </div>
    </section>
  );
}
