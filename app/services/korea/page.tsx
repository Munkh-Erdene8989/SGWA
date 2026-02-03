 "use client";

import { useI18n } from "@/lib/i18n";

export default function ServicesKoreaPage() {
  const { lang } = useI18n();

  const copy = {
    mn: {
      badge: "Үйлчилгээ · Солонгос",
      title: "Солонгосын боловсрол, ажлын визний цогц үйлчилгээ",
      intro:
        "D-2 оюутны виз, TOPIK бэлтгэл, EPS/H-2/E-7 ажлын виз, амьдралын зөвлөгөө гэх мэтээр Солонгос руу явах бүх процессыг нэг цэгээс дэмжинэ.",
      d2Title: "D-2 Оюутны виз",
      epsTitle: "EPS, H-2, E-7 ажлын виз",
      topikTitle: "TOPIK & Хэлний бэлтгэл",
      lifeTitle: "Амьдралын зөвлөгөө",
      processTitle: "Процесс хэрхэн явдаг вэ?",
    },
    en: {
      badge: "Services · Korea",
      title: "Complete education and work visa services for Korea",
      intro:
        "From D-2 student visa and TOPIK preparation to EPS / H-2 / E-7 work visas and life consulting – we support the whole journey to Korea.",
      d2Title: "D-2 Student visa",
      epsTitle: "EPS, H‑2, E‑7 work visas",
      topikTitle: "TOPIK & language preparation",
      lifeTitle: "Life & settlement support",
      processTitle: "How does the process work?",
    },
    ko: {
      badge: "서비스 · 한국",
      title: "한국 유학·취업 비자 원스톱 서비스",
      intro:
        "D-2 유학비자, TOPIK 준비, EPS/H-2/E-7 취업비자, 현지 생활 상담까지 한국 행 전 과정을 한 번에 지원합니다.",
      d2Title: "D-2 유학비자",
      epsTitle: "EPS, H‑2, E‑7 취업비자",
      topikTitle: "TOPIK 및 어학 준비",
      lifeTitle: "현지 생활 상담",
      processTitle: "프로세스는 어떻게 진행되나요?",
    },
  } as const;

  const t = copy[lang];

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
          {t.badge}
        </p>
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          {t.title}
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {t.intro}
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">{t.d2Title}</h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Их сургууль, мэргэжлийн сургуулийн сонголт</li>
            <li>• TOPIK түвшинд тохирсон сургалтын хөтөлбөр</li>
            <li>• Элсэлтийн материал, эссэ, recommendation</li>
            <li>• Визний материал бүрдүүлэлт, консултай харилцах</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">{t.epsTitle}</h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Шалгалтын бэлтгэл, шалгалтын бүртгэл</li>
            <li>• Ажлын байрны мэдээлэл, нөхцөлийн зөвлөгөө</li>
            <li>• Гэрээний нөхцөл, хөдөлмөрийн эрхийн тайлбар</li>
            <li>• Очсоны дараах амьдралын зөвлөгөө</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">{t.topikTitle}</h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Түвшин тогтоох үнэгүй assessment</li>
            <li>• Онлайн/танхимын бэлтгэл хөтөлбөрийн зөвлөгөө</li>
            <li>• Хичээлийн цагийн уян хатан хувиарлалт</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">{t.lifeTitle}</h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Орон сууц, дотуур байр сонголт</li>
            <li>• Хувийн даатгал, банк, утасны дугаар</li>
            <li>• Ажлын цагийн ажил, анхны адаптаци</li>
          </ul>
        </div>
      </section>

      <section className="mt-12 space-y-5 rounded-2xl border border-dashed border-primary/40 bg-primary-soft/40 p-6 text-sm">
        <h2 className="text-base font-semibold text-foreground">
          {t.processTitle}
        </h2>
        <ol className="grid gap-4 text-xs text-muted sm:grid-cols-4">
          <li>
            <p className="text-[11px] font-semibold text-primary">1. Consult</p>
            <p>Зорилго, хэлний түвшин, санхүүгийн боломжоо ярилцана.</p>
          </li>
          <li>
            <p className="text-[11px] font-semibold text-primary">
              2. Төлөвлөгөө
            </p>
            <p>Сургууль/виз/ажлын чиглэлийн хувийн roadmap гаргана.</p>
          </li>
          <li>
            <p className="text-[11px] font-semibold text-primary">
              3. Материал
            </p>
            <p>Баримт бичиг, эссэ, шалгалт, визний материалыг бэлдэнэ.</p>
          </li>
          <li>
            <p className="text-[11px] font-semibold text-primary">
              4. Очсоны дараа
            </p>
            <p>Очсоны дараах байр, ажил, амьдралын зөвлөгөөг үргэлжлүүлнэ.</p>
          </li>
        </ol>
      </section>
    </main>
  );
}

