import T from '@/lib/terms.json';
export const metadata = { title: 'Terms and conditions | Astagina Resort' };
export default function Terms() {
  return <main className="plain"><a className="link" href="/">Back to the resort</a><h1>Terms and conditions</h1>
    {T.map((t, i) => (/^[IVX]+\. /.test(t) ? <h2 key={i}>{t.replace(/^[IVX]+\. /, '')}</h2> : <p key={i}>{t}</p>))}</main>;
}
