/** The icons guide.yml may give a section or group (components/icons.tsx draws them). */
export const ICON_NAMES = [
  'rocket', 'plug', 'play', 'server', 'monitor', 'user', 'book', 'lightbulb', 'code', 'shield', 'download', 'settings', 'sparkles',
] as const;

export type IconName = (typeof ICON_NAMES)[number];
