import { urlset } from '@/lib/sitemap';
export const dynamic = 'force-static';
export const GET = () => urlset('guides');
