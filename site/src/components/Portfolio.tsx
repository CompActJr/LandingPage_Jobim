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
    <section id="portfolio">
      <h2>Projetos em destaque</h2>
      <p>
        Projetos conceituais que mostram como estratégia e criação ganham forma.
      </p>

      {/*grade: 1 coluna no celular, 3 em telas maiores e gap é o espacamento*/}
      <div className="grid gap-6 md:grid-cols-3">
        {/*para cada projeto da lista, cria um bloco */}
        {projetos.map((projeto) => (
            //key: identificação unica q o react exige em listas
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
