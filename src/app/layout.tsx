import localFont from 'next/font/local';
import type { Metadata } from 'next';
import { Provider } from '@/components/provider';
import { guide, thisBuild } from '@/lib/guide-config';
import './global.css';

// Inter, self-hosted from the npm package: no font service at build or view time. The opsz file
// carries both the weight and the optical-size axes, so large headings use Inter's display cut.
const inter = localFont({
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { template: `%s - ${guide.name} Docs`, default: `${guide.name} Docs` },
  description: guide.description,
};

// The accent from guide.yml (checked there for WCAG AA contrast), for both themes.
const accent = `html:root{--color-fd-primary:${guide.colors.light};--color-fd-ring:${guide.colors.light}}html.dark{--color-fd-primary:${guide.colors.dark};--color-fd-ring:${guide.colors.dark}}`;

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={thisBuild.language?.id ?? 'en'} className={inter.variable} suppressHydrationWarning>
      <head>
        <style>{accent}</style>
      </head>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
