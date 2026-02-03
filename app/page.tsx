"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const homeCopy = {
  mn: {
    badge: "Солонгос & Австрали руу Боловсрол · Хөдөлмөр зуучлал",
    heroTitle: "Солонгос, Австрали руу мөрөөдлөө биелүүлэх зам эндээс эхэлнэ!",
    heroHighlight: "эндээс эхэлнэ!",
    heroSubtitle:
      "Боловсрол + Ажлын виз + Хөдөлмөр зуучлал – 100% мэргэжлийн дэмжлэгтэйгээр гадаадад сурах, ажиллах мөрөөдлөө бодит болгоорой.",
    primaryCta: "Үнэгүй зөвлөгөө авах",
    secondaryCta: "Солонгос vs Австрали харьцуулах",
    stat1Label: "Амжилттай зуучилсан оюутан, ажилтан",
    stat2Label: "Үйлчлүүлэгчийн үнэлгээ",
    stat3Label: "Салбарын туршлага",
    consultTitle: "Түргэн үнэгүй consultation",
    consultSubtitle:
      "Богино асуултаа үлдээгээд 24 цагийн дотор мэргэжлийн хариу аваарай.",
    consultCountryLabel: "Аль улсыг сонирхож байна?",
    consultServiceLabel: "Үйлчилгээ",
    consultNameLabel: "Нэр",
    consultNamePlaceholder: "Бүтэн нэр",
    consultPhoneLabel: "Утас / WhatsApp",
    consultPhonePlaceholder: "+976 ...",
    consultIntroLabel: "Танилцуулга / Асуулт",
    consultIntroPlaceholder:
      "Одоо байгаа түвшин, зорилгоо богино тайлбарлаарай...",
    consultSubmit: "Илгээх (24 цагийн дотор хариу)",
    whyTitle: "Яагаад GSWA-г сонгох вэ?",
    whyItems: [
      {
        title: "Баталгаатай зөвлөх үйлчилгээ",
        body: "Виз, сургууль, ажил гээд бүх шатанд албан ёсны мэдээлэл, туршлага дээр суурилсан зөвлөгөө өгнө.",
      },
      {
        title: "One-stop үйлчилгээ",
        body: "Хэлний бэлтгэлээс эхлээд буудал, ажил хайлт хүртэл нэг цэгээс цогцоор нь шийднэ.",
      },
      {
        title: "Амжилтын нотолгоо",
        body: "1200+ клиент, 85%+ визний амжилтын хувь, олон улсын найдвартай партнерууд.",
      },
      {
        title: "Монгол баг, гадаад туршлага",
        body: "Солонгос, Австралид сурч, ажиллаж байсан зөвлөхүүд шууд бодит туршлагаа хуваалцана.",
      },
    ],
  },
  en: {
    badge: "Study & Work in Korea & Australia",
    heroTitle:
      "Your journey to study and work in Korea or Australia starts here.",
    heroHighlight: "starts here.",
    heroSubtitle:
      "Education + Work visa + Job placement – full professional support to make your overseas dream a reality.",
    primaryCta: "Book free consultation",
    secondaryCta: "Compare Korea vs Australia",
    stat1Label: "Students & workers successfully placed",
    stat2Label: "Average client rating",
    stat3Label: "Years of experience",
    consultTitle: "Quick free consultation",
    consultSubtitle:
      "Leave your question and our consultant will contact you within 24 hours.",
    consultCountryLabel: "Which country are you interested in?",
    consultServiceLabel: "Service",
    consultNameLabel: "Name",
    consultNamePlaceholder: "Full name",
    consultPhoneLabel: "Phone / WhatsApp",
    consultPhonePlaceholder: "+976 ...",
    consultIntroLabel: "Introduction / Question",
    consultIntroPlaceholder:
      "Briefly describe your current level and your goal...",
    consultSubmit: "Send (reply within 24 hours)",
    whyTitle: "Why choose GSWA?",
    whyItems: [
      {
        title: "Trusted professional guidance",
        body: "We provide advice based on official information and real experience at every step – visa, school and job.",
      },
      {
        title: "One-stop service",
        body: "From language prep to accommodation and job search – everything in one place.",
      },
      {
        title: "Proven track record",
        body: "1200+ clients, 85%+ visa success rate and strong international partners.",
      },
      {
        title: "Local team, global experience",
        body: "Advisors who have studied and worked in Korea and Australia share their real-life experience.",
      },
    ],
  },
  ko: {
    badge: "한국 · 호주 유학 및 취업 컨설팅",
    heroTitle: "한국, 호주에서 유학·취업의 꿈을 시작하세요.",
    heroHighlight: "여기서 시작하세요.",
    heroSubtitle:
      "유학 + 취업비자 + 일자리 연계까지, 전문 컨설턴트가 처음부터 끝까지 함께합니다.",
    primaryCta: "무료 상담 신청",
    secondaryCta: "한국 vs 호주 비교하기",
    stat1Label: "성공적으로 연계된 학생·근로자",
    stat2Label: "고객 만족도",
    stat3Label: "업계 경력",
    consultTitle: "빠른 무료 상담",
    consultSubtitle: "간단한 문의를 남겨주시면 24시간 이내에 연락드립니다.",
    consultCountryLabel: "희망 국가",
    consultServiceLabel: "서비스",
    consultNameLabel: "이름",
    consultNamePlaceholder: "성함",
    consultPhoneLabel: "전화 / WhatsApp",
    consultPhonePlaceholder: "+976 ...",
    consultIntroLabel: "소개 / 문의 내용",
    consultIntroPlaceholder: "현재 상황과 목표를 간단히 적어주세요...",
    consultSubmit: "보내기 (24시간 이내 회신)",
    whyTitle: "왜 GSWA인가요?",
    whyItems: [
      {
        title: "신뢰할 수 있는 전문 상담",
        body: "비자, 학교, 취업 전 과정에서 공식 정보와 실제 경험을 바탕으로 컨설팅합니다.",
      },
      {
        title: "원스톱 서비스",
        body: "어학 준비부터 숙소, 일자리까지 한 번에 지원합니다.",
      },
      {
        title: "검증된 성과",
        body: "1200+ 고객, 85%+ 비자 승인율, 탄탄한 국제 파트너십.",
      },
      {
        title: "현지 경험이 있는 몽골 팀",
        body: "한국·호주 유학 및 취업 경험이 있는 컨설턴트가 실제 노하우를 공유합니다.",
      },
    ],
  },
} as const;

export default function Home() {
  const { lang } = useI18n();
  const t = homeCopy[lang];
  return (
    <div className="min-h-screen home-hero">
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <section className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center rounded-full bg-primary-soft/70 px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/15"
            >
              {t.badge}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {t.heroTitle.split(t.heroHighlight)[0]}
              <span className="text-primary">{t.heroHighlight}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="max-w-xl text-sm leading-relaxed text-muted sm:text-base"
            >
              {t.heroSubtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap items-center gap-3"
            >
              <button className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white shadow-[0_18px_40px_rgba(11,77,186,0.35)] transition hover:-translate-y-0.5 hover:bg-primary/90">
                {t.primaryCta}
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-border-subtle bg-background/80 px-5 py-2.5 text-sm font-medium text-foreground/90 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft/40">
                {t.secondaryCta}
              </button>
            </motion.div>
            <motion.dl
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-4 grid gap-4 text-xs text-muted sm:grid-cols-3 sm:text-sm"
            >
              <div className="rounded-2xl bg-surface-soft p-3 shadow-sm ring-1 ring-border-subtle/60">
                <dt className="font-semibold text-foreground">1200+</dt>
                <dd>{t.stat1Label}</dd>
              </div>
              <div className="rounded-2xl bg-surface-soft p-3 shadow-sm ring-1 ring-border-subtle/60">
                <dt className="font-semibold text-foreground">4.9 ★</dt>
                <dd>{t.stat2Label}</dd>
              </div>
              <div className="rounded-2xl bg-surface-soft p-3 shadow-sm ring-1 ring-border-subtle/60">
                <dt className="font-semibold text-foreground">5+ жил</dt>
                <dd>{t.stat3Label}</dd>
        </div>
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-3xl" />
            <div className="rounded-3xl border border-border-subtle bg-surface-elevated p-6 shadow-xl shadow-primary/10 backdrop-blur-xl">
              <h2 className="text-sm font-semibold text-foreground">
                {t.consultTitle}
              </h2>
              <p className="mt-1 text-xs text-muted">
                {t.consultSubtitle}
              </p>
              <form className="mt-4 space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">
                    {t.consultCountryLabel}
                  </label>
                  <select className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring">
                    <option>Солонгос</option>
                    <option>Австрали</option>
                    <option>Хоёул</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">
                    {t.consultServiceLabel}
                  </label>
                  <select className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring">
                    <option>Оюутны виз</option>
                    <option>Ажлын виз / хөдөлмөр зуучлал</option>
                    <option>Сургууль сонголт</option>
                    <option>Бусад зөвлөгөө</option>
                  </select>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-foreground">
                      {t.consultNameLabel}
                    </label>
                    <input
                      className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                      placeholder={t.consultNamePlaceholder}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-foreground">
                      {t.consultPhoneLabel}
                    </label>
                    <input
                      className="w-full rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                      placeholder={t.consultPhonePlaceholder}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">
                    {t.consultIntroLabel}
                  </label>
                  <textarea
                    rows={3}
                    className="w-full resize-none rounded-xl border border-border-subtle bg-background px-3 py-2 text-xs outline-none ring-primary/30 focus:ring"
                    placeholder={t.consultIntroPlaceholder}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-white shadow-[0_16px_35px_rgba(11,77,186,0.40)] transition hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  {t.consultSubmit}
                </button>
              </form>
            </div>
          </motion.div>
        </section>

        <section className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="text-lg font-semibold text-foreground"
          >
            {t.whyTitle}
          </motion.h2>
          <div className="grid gap-4 md:grid-cols-4">
            {t.whyItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm ring-0 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              >
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1 text-xs text-muted group-hover:text-foreground/80">
                  {item.body}
                </p>
              </motion.div>
            ))}
        </div>
        </section>
      </main>
    </div>
  );
}
