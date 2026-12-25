import { core } from './core';
import { cities } from './cities';
import { guides } from './guides';
import { posts } from './posts';

export const allPages = [...core, ...cities, ...guides, ...posts];
export const byPath = Object.fromEntries(allPages.map((p) => [p.path, p]));
export { posts };
