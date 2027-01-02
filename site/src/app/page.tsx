import Abertura from "@/components/Abertura";
import QuemSomos from "@/components/Quemsomos";
import Servicos from "@/components/Servicos";
import Portfolio from "@/components/Portfolio";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Abertura />
        <QuemSomos />
        <Servicos />
        <Portfolio />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
