import type { Metadata } from "next";
import Link from "next/link";

type BlogPost = {
  slug: string;
  title: string;
  category: string;
  content: string[];
};

const posts: BlogPost[] = [
  {
    slug: "korea-student-visa-2025",
    title: "Солонгосын оюутны виз 2025 он: Шинэчлэгдсэн шаардлагууд",
    category: "Виз мэдээ",
    content: [
      "2025 оноос Солонгосын D-2 оюутны визний шаардлагад хэд хэдэн шинэ өөрчлөлт орсон. Санхүүгийн нотлогдол, хэлний түвшин, онлайн сургуульд суралцах боломж зэрэгт шинэ заалт нэмэгдсэн.",
      "GSWA баг эдгээр өөрчлөлтийг албан ёсны эх сурвалжаас тогтмол хянаж, клиент бүрийн нөхцөл байдалд тохируулан зөвлөгөө өгдөг.",
    ],
  },
  {
    slug: "australia-tafe-vs-university",
    title: "TAFE vs University: Аль нь танд илүү тохирох вэ?",
    category: "Сургууль сонголт",
    content: [
      "Австралийн TAFE болон их сургууль хоёр өөр зорилго, бүтэцтэй. TAFE нь практик, богино хугацааны мэргэжлийн ур чадварт илүү төвлөрдөг бол их сургууль нь академик, судалгааны чиглэл давамгай.",
      "Санхүү, хугацаа, урт хугацааны карьерын зорилгоос шалтгаалж танд аль зам тохирохыг GSWA-ийн зөвлөхүүд хамт тодорхойлж өгнө.",
    ],
  },
];

type PageProps = {
  params: { slug: string };
};

export function generateMetadata({ params }: PageProps): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) {
    return {
      title: "Блог - GSWA",
    };
  }
  return {
    title: `${post.title} | GSWA Blog`,
    description: post.content[0]?.slice(0, 140),
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <p className="text-xs text-muted">
          Мэдээлэл олдсонгүй.{" "}
          <Link href="/blog" className="text-primary hover:underline">
            Блог руу буцах
          </Link>
          .
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
        {post.category}
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
        {post.title}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
        {post.content.map((paragraph) => (
          <p key={paragraph.slice(0, 20)}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-8 text-xs text-muted">
        <Link href="/blog" className="text-primary hover:underline">
          ← Бусад нийтлэлүүд рүү буцах
        </Link>
      </div>
    </main>
  );
}

