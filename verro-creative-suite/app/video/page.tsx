export const metadata = { title: "Video Clips" };
export default function Page(){
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 container-prose">
      <h1 className="text-4xl graffiti-title">AI Video Clip Generator</h1>
      <p>Upload your footage or paste a link. Auto-captions & beat sync (mock UI).</p>
      <div className="card mt-6 space-y-4">
        <input type="file" accept="video/*" className="w-full"/>
        <input className="w-full rounded-xl bg-black/40 border border-white/10 p-3" placeholder="…or paste video URL" />
        <button className="px-5 py-3 rounded-2xl bg-brand.mag text-black font-semibold shadow-mag">Generate Clips</button>
      </div>
    </div>
  );
}
