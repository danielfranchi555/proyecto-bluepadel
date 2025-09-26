import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { CantinaProvider } from '@/context/CantinaContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gestión Cantina - Sistema de Ventas',
  description: 'Sistema de gestión de cantina con LocalStorage',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <CantinaProvider>
          {children}
        </CantinaProvider>
      </body>
    </html>
  );
}