//moldura do site: o q vale para todas as paginas(idioma, fonte, titulo)
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
//carrega o css e o tailwind no site todo
import './globals.css';

//fonte do site e as espessuras que serao usadas
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

//texto que aparece na aba do navegador
export const metadata: Metadata = {
  title: 'Jobim Digital - Agência de publicidade em Santa Maria',
};

//children = o conteudo da pagina(oq vem do page.tsx)
export default function RootLayout({ children }: { children: React.ReactNode}) {
  return (
    <html lang='pt-BR'>
      <body className={poppins.className}>{children}</body>
    </html>
  )
}
