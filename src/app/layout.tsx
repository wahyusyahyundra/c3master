import type { Metadata } from 'next';
import { Inter, Poppins, Manrope } from 'next/font/google';
import { headers } from 'next/headers';

import WalletProvider from '@/context/WalletProvider';
import { SidebarProvider } from '@/context/SidebarProvider';

import './globals.css';

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '900'],
});

const poppins = Poppins({
    variable: '--font-poppins',
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
});

const manrope = Manrope({
    variable: '--font-manrope',
    subsets: ['latin'],
    weight: ['400'],
});

export const metadata: Metadata = {
    title: 'C3',
    description: 'C3',
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const headersObj = await headers();
    const cookies = headersObj.get('cookie');

    return (
        <html lang='en'>
            <body
                className={`${inter.variable} ${poppins.variable} ${manrope.variable} antialiased`}
            >
                <WalletProvider cookies={cookies}>
                    <SidebarProvider>{children}</SidebarProvider>
                </WalletProvider>
            </body>
        </html>
    );
}
