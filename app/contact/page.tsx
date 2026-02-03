 "use client";

import { useI18n } from "@/lib/i18n";

export default function ContactPage() {
  const { lang } = useI18n();

  const copy = {
    mn: {
      badge: "Холбоо барих",
      title: "Үнэгүй consultation захиалах",
      intro:
        "Доорх формыг бөглөөд 24 цагийн дотор манай зөвлөх тантай утсаар эсвэл онлайн уулзалт товлон холбогдоно.",
      name: "Нэр",
      namePlaceholder: "Бүтэн нэр",
      phone: "Утас",
      email: "Имэйл",
      service: "Үйлчилгээ",
      country: "Улс",
      message: "Мессеж / Танилцуулга",
      messagePlaceholder:
        "Одоо байгаа түвшин, зорилго, асуултаа бичнэ үү...",
      submit: "Илгээх (24 цагийн дотор хариу)",
      quickTitle: "Хурдан холбоо",
      officeTitle: "Оффисын байршил",
      officeText: "Улаанбаатар хот, Сүхбаатар дүүрэг, ... (хаяг орох)",
      mapText: "Энд Google Maps embed байрлана (оффисын байршлыг оруулна).",
    },
    en: {
      badge: "Contact",
      title: "Book a free consultation",
      intro:
        "Fill in the form below and our consultant will call or schedule an online meeting within 24 hours.",
      name: "Name",
      namePlaceholder: "Full name",
      phone: "Phone",
      email: "Email",
      service: "Service",
      country: "Country",
      message: "Message / Introduction",
      messagePlaceholder:
        "Describe your current situation, goals and questions...",
      submit: "Send (reply within 24 hours)",
      quickTitle: "Quick contact",
      officeTitle: "Office location",
      officeText: "Ulaanbaatar city, Sukhbaatar district, ... (address)",
      mapText: "Google Maps embed will be placed here (office location).",
    },
    ko: {
      badge: "문의하기",
      title: "무료 상담 예약",
      intro:
        "아래 양식을 작성해 주시면 24시간 이내에 전화 또는 온라인 미팅을 통해 연락드립니다.",
      name: "이름",
      namePlaceholder: "성함",
      phone: "전화번호",
      email: "이메일",
      service: "서비스",
      country: "국가",
      message: "메시지 / 자기소개",
      messagePlaceholder:
        "현재 상황과 목표, 궁금한 점을 간단히 적어주세요...",
      submit: "보내기 (24시간 이내 회신)",
      quickTitle: "빠른 연락처",
      officeTitle: "사무실 위치",
      officeText: "울란바토르 시, 수흐바타르 구 ... (주소 입력)",
      mapText: "Google 지도(사무실 위치)가 여기에 표시됩니다.",
    },
  } as const;

  const t = copy[lang];

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <section className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-start">
        <div className="space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            {t.badge}
          </p>
          <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
            {t.title}
          </h1>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {t.intro}
          </p>

          <form className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">
                  {t.name}
                </label>
                <input
                  className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                  placeholder={t.namePlaceholder}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">
                  {t.phone}
                </label>
                <input
                  className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                  placeholder="+976 ..."
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-foreground">
                {t.email}
              </label>
              <input
                type="email"
                className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                placeholder="name@email.com"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">
                  {t.service}
                </label>
                <select className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring">
                  <option>Оюутны виз</option>
                  <option>Ажлын виз / хөдөлмөр зуучлал</option>
                  <option>Миграци / PR</option>
                  <option>Бусад</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">
                  {t.country}
                </label>
                <select className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring">
                  <option>Солонгос</option>
                  <option>Австрали</option>
                  <option>Хоёул</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-foreground">
                {t.message}
              </label>
              <textarea
                rows={4}
                className="w-full resize-none rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                placeholder={t.messagePlaceholder}
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-primary/90 sm:w-auto"
            >
              {t.submit}
            </button>
          </form>
        </div>

        <aside className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 text-sm shadow-sm">
          <h2 className="text-sm font-semibold text-foreground">
            {t.quickTitle}
          </h2>
          <ul className="space-y-1 text-xs text-muted">
            <li>Утас: +976 ХХХХ-ХХХХ</li>
            <li>Имэйл: info@gswa.mn</li>
            <li>WhatsApp / Telegram: +976 ХХХХ-ХХХХ</li>
            <li>Facebook, Instagram, YouTube, TikTok</li>
          </ul>
          <div className="mt-3 space-y-1 text-xs text-muted">
            <p className="font-medium text-foreground">{t.officeTitle}</p>
            <p>{t.officeText}</p>
          </div>
          <div className="mt-3 h-40 w-full rounded-xl bg-surface-soft text-[11px] text-muted">
            <p className="p-3">{t.mapText}</p>
          </div>
        </aside>
      </section>
    </main>
  );
}

