// A heading whose words rise into place when its section arrives
export function Rise({ children, as: T = 'h2', ...r }) {
  const W = String(children).split(' ');
  return <T className="rise" {...r}>{W.map((w, i) => [<span key={i}><i style={{ '--i': i }}>{w}</i></span>, i < W.length - 1 ? ' ' : ''])}</T>;
}
