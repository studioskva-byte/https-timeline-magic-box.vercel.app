export const metadata = { title: "Post Scheduler" };
export default function Page(){
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 container-prose">
      <h1 className="text-4xl graffiti-title">Smart Post Scheduler</h1>
      <p>Plan & queue posts for YouTube, TikTok, Instagram, X, LinkedIn (mock UI).</p>
      <form className="card mt-6 space-y-4">
        <input className="w-full rounded-xl bg-black/40 border border-white/10 p-3" placeholder="Caption or post text"/>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex items-center gap-2"><input type="checkbox" defaultChecked/> YouTube</label>
          <label className="flex items-center gap-2"><input type="checkbox" defaultChecked/> Instagram</label>
          <label className="flex items-center gap-2"><input type="checkbox" defaultChecked/> TikTok</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> X</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> LinkedIn</label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="datetime-local" className="rounded-xl bg-black/40 border border-white/10 p-3"/>
          <select className="rounded-xl bg-black/40 border border-white/10 p-3">
            <option>Auto-optimize time</option><option>Manual</option>
          </select>
        </div>
        <button className="px-5 py-3 rounded-2xl bg-brand.mag text-black font-semibold shadow-mag">Schedule</button>
      </form>
    </div>
  );
}
