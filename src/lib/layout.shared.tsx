import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Brand } from '@/components/brand';

/** Every Smart IS product guide is listed on the organisation's home page. */
export const ALL_GUIDES_URL = 'https://oracularis.github.io/';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <Brand />, url: '/' },
    links: [{ text: 'All guides', url: ALL_GUIDES_URL, active: 'none' }],
    themeSwitch: { mode: 'light-dark-system' },
  };
}
