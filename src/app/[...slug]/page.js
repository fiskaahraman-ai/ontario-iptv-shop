import PageView from '@/components/PageView';
import { allPages } from '@/data';
import { metaFor } from '@/lib/schema';

export const dynamicParams = false;
const pathOf = (slug) => `/${slug.join('/')}/`;
export function generateStaticParams() {
  return allPages.filter((p) => p.path !== '/').map((p) => ({ slug: p.path.split('/').filter(Boolean) }));
}
export async function generateMetadata({ params }) {
  return metaFor(pathOf((await params).slug));
}
export default async function Page({ params }) {
  return <PageView path={pathOf((await params).slug)} />;
}
