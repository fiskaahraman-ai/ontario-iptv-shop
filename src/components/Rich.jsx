import Link from 'next/link';

// Turns [anchor](/path/) into a link; a link to the page you are on stays plain text.
export default function Rich({ text, self }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    if (m[2] === self) return m[1];
    return <Link key={i} href={m[2]}>{m[1]}</Link>;
  });
}
