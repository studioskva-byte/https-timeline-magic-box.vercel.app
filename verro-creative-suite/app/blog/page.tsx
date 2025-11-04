export const metadata = { title: "Blog" };
export default function Page(){
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 container-prose">
      <h1 className="text-4xl graffiti-title">Blog</h1>
      <p>Drop SEO articles, product updates, and tutorials.</p>
      <article className="card mt-6">
        <h2>How to plan a weekly content pipeline</h2>
        <p>Map ideas → scripts → clips → thumbnails → scheduler. Keep it tight and consistent.</p>
        <a href="#" className="text-brand.aqua mt-3 inline-block">Read more →</a>
      </article>
    </div>
  );
}
