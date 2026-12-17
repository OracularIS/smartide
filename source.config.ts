import { defineConfig } from 'fumadocs-mdx/config';
import { remarkGuide } from './src/lib/remark-guide';

// Fumadocs MDX 16 defines collections in lib/source.ts (Macro API); this file holds the MDX options.
export default defineConfig({
  mdxOptions: {
    // First, so it sees the author's Markdown before Fumadocs turns images into imports.
    remarkPlugins: (defaults) => [remarkGuide, ...defaults],
  },
});
