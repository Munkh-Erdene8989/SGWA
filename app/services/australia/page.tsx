 "use client";

import { useI18n } from "@/lib/i18n";

export default function ServicesAustraliaPage() {
  const { lang } = useI18n();

  const copy = {
    mn: {
      badge: "Үйлчилгээ · Австрали",
      title: "Австралийн боловсрол, миграци, ажлын боломжууд",
      intro:
        "Student visa (Subclass 500), TAFE/University, Skilled Migration (189/190/491), Working Holiday, Post-study work visa зэрэг Австралид сурах, ажиллах гол боломжуудыг нэг дороос төлөвлөж өгнө.",
      fitTitle: "Танд ямар виз тохирох вэ?",
      fitIntro:
        "Доорх асуултуудыг consultation дээр хамт бөглөснөөр танд хамгийн тохиромжтой виз, сургалт, миграцийн чиглэлийг тодорхойлж өгнө.",
    },
    en: {
      badge: "Services · Australia",
      title: "Study, migration and work opportunities in Australia",
      intro:
        "We help you plan the main pathways to Australia: Student visa (Subclass 500), TAFE/University, Skilled Migration (189/190/491), Working Holiday and post‑study work visas.",
      fitTitle: "Which visa suits you best?",
      fitIntro:
        "By answering the questions below during consultation, we identify the most suitable visa, course and migration pathway for you.",
    },
    ko: {
      badge: "서비스 · 호주",
      title: "호주 유학·이민·취업 기회",
      intro:
        "Student visa (Subclass 500), TAFE/대학교, 기술이민(189/190/491), 워킹홀리데이, 졸업 후 취업비자 등 호주 유학·취업의 주요 경로를 함께 설계합니다.",
      fitTitle: "어떤 비자가 나에게 맞을까요?",
      fitIntro:
        "아래 질문들을 상담 시 함께 검토하여, 고객님께 가장 적합한 비자·과정·이민 경로를 제안드립니다.",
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
          <h2 className="font-semibold text-foreground">
            Student Visa (Subclass 500)
          </h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Сургуулийн, хотын, мэргэжлийн зөв сонголт</li>
            <li>• GTE statement, санхүүгийн нотлогдол</li>
            <li>• IELTS/PTE бэлтгэлд зөвлөгөө</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">Skilled Migration</h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• 189, 190, 491 визний төрлүүдийн ялгаа, шаардлага</li>
            <li>• Skills assessment, occupation list-ийн зөвлөгөө</li>
            <li>• Expression of Interest (EOI) бэлтгэл</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">
            Working Holiday (417/462)
          </h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Нөхцөл, эрх, хязгаарлалтыг тодорхой тайлбарлана</li>
            <li>• Анхны буудал, ажил олох стратеги</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm">
          <h2 className="font-semibold text-foreground">Post-study Work Visa</h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>• Сургалтын дараах ажлын визний боломж</li>
            <li>• Карьер, ажил хайх стратеги</li>
          </ul>
        </div>
      </section>

      <section className="mt-12 space-y-5 rounded-2xl border border-dashed border-primary/40 bg-primary-soft/40 p-6 text-sm">
        <h2 className="text-base font-semibold text-foreground">
          {t.fitTitle}
        </h2>
        <p className="text-xs text-muted">{t.fitIntro}</p>
        <ul className="grid gap-3 text-xs text-muted sm:grid-cols-2">
          <li>• Одоо байгаа боловсрол, мэргэжил, ажиллах туршлага</li>
          <li>• Англи хэлний түвшин (IELTS, PTE, эсвэл туршилтын үр дүн)</li>
          <li>• Санхүүгийн боломж, хугацааны төлөвлөгөө</li>
          <li>• Урт хугацааны зорилго (суурьших уу, туршлага цуглуулах уу)</li>
        </ul>
      </section>
    </main>
  );
}

