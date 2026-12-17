import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

// Built once into a static file; the search dialog loads it in the browser. No search service.
export const { staticGET: GET } = createFromSource(source, { language: 'english' });
