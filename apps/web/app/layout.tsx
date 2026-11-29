import type { ReactNode } from 'react';
import { CuentaMenu } from './CuentaMenu';

// Logo y favicon de Uyari: salen de Plataforma (proyecto «uyariy»), igual que en los demás productos.
const MARCA = 'https://plataforma.conpakta.com/r/uyariy';
export const metadata = {
  title: 'Uyari', description: 'Asistente de reuniones de ConPakta',
  icons: { icon: { url: `${MARCA}/favicon`, type: 'image/png' }, apple: `${MARCA}/favicon` },
  referrer: 'same-origin' as const, // el favicon y el logo se piden a Plataforma sin enviar la ruta de esta página
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 2rem', borderBottom: '1px solid #e5e7eb' }}>
          <img src={`${MARCA}/logo_horizontal_claro`} alt="Uyari" height={36} referrerPolicy="no-referrer" style={{ display: 'block', height: 36, width: 'auto' }} />
          <CuentaMenu />
        </header>
        <div style={{ padding: '2rem' }}>{children}</div>
      </body>
    </html>
  );
}
