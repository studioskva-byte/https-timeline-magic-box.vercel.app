export const metadata = { title: "Thumbnails" };
export default function Page(){
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 container-prose">
      <h1 className="text-4xl graffiti-title">Thumbnail Lab</h1>
      <p>Design CTR‑winning thumbnails with presets and face pop (mock UI).</p>
      <div className="card mt-6 space-y-4">
        <input type="file" accept="image/*" className="w-full"/>
        <div className="grid grid-cols-2 gap-4">
          <button className="px-4 py-2 rounded-xl bg-black/40 border border-white/10">Bold Gamer</button>
          <button className="px-4 py-2 rounded-xl bg-black/40 border border-white/10">Cinematic Neon</button>
          <button className="px-4 py-2 rounded-xl bg-black/40 border border-white/10">Clean Creator</button>
          <button className="px-4 py-2 rounded-xl bg-black/40 border border-white/10">Tech Minimal</button>
        </div>
        <button className="px-5 py-3 rounded-2xl bg-brand.aqua text-black font-semibold shadow-neon">Export PNG</button>
      </div>
    </div>
  );
}
