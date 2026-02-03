 "use client";

import { useI18n } from "@/lib/i18n";

export default function SuccessStoriesPage() {
  const { lang } = useI18n();

  const copy = {
    mn: {
      badge: "Амжилтын түүхүүд",
      title: "Бодит түүхүүд, бодит өөрчлөлтүүд",
      intro:
        "Солонгос, Австралид суралцаж, ажиллаж, амьдралаа өөрчилсөн залуучуудын богино түүхүүд. Та ч гэсэн дараагийн амжилтын түүх байж болно.",
      filters: [
        "Бүгд",
        "Солонгос · Боловсрол",
        "Солонгос · Ажил",
        "Австрали · Боловсрол",
        "Австрали · Ажил",
      ],
      highlightTitle: "Та дараагийн амжилтын түүх байх боломжтой",
      highlightIntro:
        "Богинохон анкет бөглөөд, өөрийн нөхцөл байдалд хамгийн тохирсон замыг бидэнтэй хамт төлөвлөе.",
    },
    en: {
      badge: "Success stories",
      title: "Real stories, real change",
      intro:
        "Short stories of young people who studied, worked and changed their lives in Korea and Australia. You could be the next success story.",
      filters: [
        "All",
        "Korea · Study",
        "Korea · Work",
        "Australia · Study",
        "Australia · Work",
      ],
      highlightTitle: "You can be our next success story",
      highlightIntro:
        "Fill out a short questionnaire and we’ll design the most suitable pathway for your situation together.",
    },
    ko: {
      badge: "성공 사례",
      title: "실제 이야기, 실제 변화",
      intro:
        "한국과 호주에서 유학·취업을 통해 삶을 바꾼 청년들의 짧은 이야기입니다. 다음 성공 사례의 주인공은 여러분이 될 수 있습니다.",
      filters: [
        "전체",
        "한국 · 유학",
        "한국 · 취업",
        "호주 · 유학",
        "호주 · 취업",
      ],
      highlightTitle: "다음 성공 사례의 주인공이 되어 보세요",
      highlightIntro:
        "간단한 설문을 작성하시면, 고객님의 상황에 가장 적합한 경로를 함께 설계해 드립니다.",
    },
  } as const;

  const t = copy[lang];
  const filters = t.filters;

  const stories = [
    {
      name: "Ану",
      country: "Солонгос",
      type: "Боловсрол",
      title: "TOPIK 4 → Сөүлд бакалавр",
      result: "D-2 виз амжилттай, scholarship-тэй элсэлт",
    },
    {
      name: "Бат",
      country: "Австрали",
      type: "Боловсрол",
      title: "IELTS 6.5 → Melbourne-д Master",
      result: "Subclass 500 виз, post-study work visa төлөвлөгөөтэй",
    },
    {
      name: "Саруул",
      country: "Солонгос",
      type: "Ажил",
      title: "EPS-ээр үйлдвэрээс оффисын ажил руу",
      result: "Гэрээ шинэчлэлт, илүү өндөр цалинтай ажилд орсон",
    },
  ];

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

      <section className="mt-8 space-y-4">
        <div className="flex flex-wrap gap-2 text-xs">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`rounded-full border border-border-subtle bg-background px-3 py-1 text-[11px] text-muted transition hover:border-primary/60 hover:text-primary`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.title}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm"
            >
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-primary">
                  {story.country} · {story.type}
                </p>
                <h2 className="text-sm font-semibold text-foreground">
                  {story.title}
                </h2>
                <p className="text-xs text-muted">
                  Before: Монголд байсан, чиглэлээ эргэлзэж байсан{" "}
                  {story.name}.<br />
                  Process: GSWA-тай зөвлөлдөж, түвшинд нь тохирсон замыг
                  төлөвлөсөн.<br />
                  After: {story.result}.
                </p>
              </div>
              <p className="mt-3 text-[11px] text-muted">
                *Эдгээр нь жишээ түүхүүд бөгөөд жинхэнэ клиентүүдийн мэдээллийг
                нууцлалын үүднээс өөрчилсөн болно.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 rounded-2xl border border-dashed border-primary/40 bg-primary-soft/40 p-6 text-sm md:grid-cols-[2fr,3fr]">
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-foreground">
            {t.highlightTitle}
          </h2>
          <p className="text-xs text-muted">{t.highlightIntro}</p>
        </div>
        <div className="grid gap-3 text-xs text-muted sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold text-primary">
              85%+ визний амжилт
            </p>
            <p>Сонгосон зам нь шаардлага хангаж байгааг нарийн нягталдаг.</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-primary">
              300+ ажилд орсон
            </p>
            <p>Солонгос, Австралид ажлын байраа олсон клиентүүд.</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-primary">
              Урт хугацааны зорилго
            </p>
            <p>Зөвхөн виз бус, карьерыг нь харсан төлөвлөгөө гаргана.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

