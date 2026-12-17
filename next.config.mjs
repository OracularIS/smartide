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

// The guide's own address, as configure-pages set it: the current version in the default language.
const sitePath = config.basePath ?? '';

// An older version or another language is a second build, served under the guide's address:
// GUIDE_VERSION=1 builds /<repo>/v/1/, GUIDE_LANGUAGE=fr builds /<repo>/fr/, both /<repo>/fr/v/1/.
// guide-config.ts checks each against guide.yml `versions` and `languages`.
const id = (name) => {
  const value = process.env[name] ?? '';
  if (value && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) throw new Error(`${name}="${value}": use the id from docs/guide.yml`);
  return value;
};
const language = id('GUIDE_LANGUAGE');
const version = id('GUIDE_VERSION');
const subPath = `${language ? `/${language}` : ''}${version ? `/v/${version}` : ''}`;
if (subPath) config.basePath = `${sitePath}${subPath}`;

// The search dialog fetches its index from <basePath>/api/search, so the client needs the base path;
// the version and language selectors link from the guide's address.
Object.assign(
  config,
  createMDX()({
    ...config,
    env: { GUIDE_BASE_PATH: config.basePath ?? '', GUIDE_SITE_PATH: sitePath, GUIDE_LANGUAGE: language, GUIDE_VERSION: version },
  }),
);
