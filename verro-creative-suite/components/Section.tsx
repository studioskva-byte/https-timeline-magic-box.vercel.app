export default function Section(props: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h2 className="text-3xl md:text-4xl graffiti-title">{props.title}</h2>
        {props.subtitle && <p className="text-white/80 mt-2">{props.subtitle}</p>}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{props.children}</div>
    </section>
  );
}
