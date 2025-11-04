export const metadata = { title: "AI Writing" };
export default function Page(){
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 container-prose">
      <h1 className="text-4xl graffiti-title">AI Writing Studio</h1>
      <p>Draft scripts, captions, hooks, and blogs. (Connect your backend later.)</p>
      <form className="card mt-6 space-y-4">
        <label className="block">
          <span className="text-sm text-white/70">Goal</span>
          <input className="mt-1 w-full rounded-xl bg-black/40 border border-white/10 p-3" placeholder="YouTube script about..." />
        </label>
        <label className="block">
          <span className="text-sm text-white/70">Tone</span>
          <select className="mt-1 w-full rounded-xl bg-black/40 border border-white/10 p-3">
            <option>Bold</option><option>Educational</option><option>Hype</option><option>Chill</option>
          </select>
        </label>
        <button className="px-5 py-3 rounded-2xl bg-brand.aqua text-black font-semibold shadow-neon">Generate Draft</button>
      </form>
    </div>
  );
}
