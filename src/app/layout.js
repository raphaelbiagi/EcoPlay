import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700', '800', '900'],
    display: 'swap',
    variable: '--font-montserrat',
});

export const metadata = {
    title: 'EcoPlay - Sustentabilidade começa em casa',
    description:
        'Jogo interativo de educação em sustentabilidade para adultos: resíduos, energia, água e o clima hoje, com ranking ao vivo.',
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    themeColor: '#102215',
};

export default function RootLayout({ children }) {
    return (
        <html lang="pt-br">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className={montserrat.className} style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}>
                {children}
            </body>
        </html>
    );
}
