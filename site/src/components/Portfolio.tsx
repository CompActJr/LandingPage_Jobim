//image eh o componente do next para exibir imagens
import Image from 'next/image';

//lista de projetos
const projetos = [
  {
    nome: 'Casa Ipê',
    tipo: 'Identidade visual',
    foto: '/assets/casa-ipe-1.jpg',
  },
  {
    nome: 'Pulso em Movimento',
    tipo: 'Identidade visual',
    foto: '/assets/pulso-1.jpg',
  },
  {
    nome: 'Horizonte Local',
    tipo: 'Campanha digital',
    foto: '/assets/horizonte-1.jpg',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="max-w-[1080px] mx-auto px-8 py-18">
      <p className="text-[13px] tracking-[1.35px] font-semibold text-laranja before:content-[''] before:inline-block before:w-2 before:h-2 before:rounded-full before:mr-2.5 before:bg-laranja after:content-[''] after:inline-block after:w-9 after:h-0.5 after:align-middle after:ml-3 after:bg-laranja">
        Portfólio e Parceiros
      </p>
      <h2 className="font-extrabold tracking-tight text-3xl md:text-[38px] leading-[1.1]">
        Projetos em <em className="text-laranja not-italic">destaque</em>
      </h2>
      <p className="py-2 text-cinza text-[15px]">
        Projetos conceituais que mostram como estratégia e criação ganham forma.
      </p>

      {/*grade: 1 coluna no celular, 3 em telas maiores e gap é o espacamento*/}
      <div className="grid md:grid-cols-[1.8fr_1fr] md:grid-rows-[repeat(2,230px)] gap-5 auto-rows-[320px]">
        {/*para cada projeto da lista, cria um bloco */}
        {projetos.map((projeto) => (
          //key: identificação unica q o react exige em listas
          <article key={projeto.nome} className='relative overflow-hidden rounded-[28px] md:first:row-span-2'>
            <Image className='absolute w-full h-full object-cover inset-0'
              src={projeto.foto}
              alt={projeto.nome}
              width={388}
              height={264}
            />
            <p>{projeto.tipo}</p>
            <h3>{projeto.nome}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
