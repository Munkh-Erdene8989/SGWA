import Link from "next/link";

const posts = [
  {
    slug: "korea-student-visa-2025",
    title: "Солонгосын оюутны виз 2025 он: Шинэчлэгдсэн шаардлагууд",
    category: "Виз мэдээ",
  },
  {
    slug: "australia-tafe-vs-university",
    title: "TAFE vs University: Аль нь танд илүү тохирох вэ?",
    category: "Сургууль сонголт",
  },
  {
    slug: "first-job-in-korea",
    title: "Солонгост очоод анхны ажлаа хэрхэн олох вэ?",
    category: "Ажлын байр",
  },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
          Блог / Мэдээ
        </p>
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Виз, сургууль, ажил, амьдралын бодит зөвлөгөө
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          Солонгос, Австралийн визний өөрчлөлт, сургуулийн агуулга,
          scholarship, ажлын байр болон амьдралын туршлагыг блог хэлбэрээр тогтмол
          хуваалцана.
        </p>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-primary">
                {post.category}
              </p>
              <h2 className="text-sm font-semibold text-foreground">
                {post.title}
              </h2>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
              <span>3–5 мин уншина</span>
              <Link
                href={`/blog/${post.slug}`}
                className="font-medium text-primary hover:underline"
              >
                Дэлгэрэнгүй
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

