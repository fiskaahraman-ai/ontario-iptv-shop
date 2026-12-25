import sizes from '@/data/sizes.json';

export default function Img({ name, alt, lead = false, className }) {
  const [w, h] = sizes[name];
  return (
    <img src={`/img/${name}.webp`} alt={alt} width={w} height={h} className={className}
      loading={lead ? 'eager' : 'lazy'} fetchPriority={lead ? 'high' : undefined} decoding="async" />
  );
}
