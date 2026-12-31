import Image from 'next/image';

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
    <section id="portfolio">
      <h2>Projetos em destaque</h2>
      <p>
        Projetos conceituais que mostram como estratégia e criação ganham forma.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {projetos.map((projeto) => (
          <article key={projeto.nome}>
            <Image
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
