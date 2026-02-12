import Link from 'next/link';

const links = [
  ['Overview', '/overview'],
  ['Equities', '/equities'],
  ['Crypto', '/crypto'],
  ['Real Estate', '/real-estate'],
  ['Cash', '/cash'],
  ['Settings', '/settings'],
];

export function Nav() {
  return <nav className="flex gap-3 text-sm">{links.map(([label, href]) => <Link key={href} href={href} className="rounded bg-slate-800 px-3 py-1">{label}</Link>)}</nav>;
}
