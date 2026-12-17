import { createMDX } from 'fumadocs-mdx/next';

// GitHub's Pages workflow (actions/configure-pages, static_site_generator: next) edits this object
// before the build: it adds output: 'export', basePath: '/<repo>' and images.unoptimized.
// It finds the object only as `const config = { ... }; export default config` - not inside a call
// such as `export default withMDX(config)` - so the MDX plugin is applied in place below.
const config = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;

// The search dialog fetches its index from <basePath>/api/search, so the client needs the base path.
Object.assign(config, createMDX()({ ...config, env: { GUIDE_BASE_PATH: config.basePath ?? '' } }));
