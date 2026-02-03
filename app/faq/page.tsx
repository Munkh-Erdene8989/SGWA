 "use client";

import { useI18n } from "@/lib/i18n";

export default function FAQPage() {
  const { lang } = useI18n();

  const copy = {
    mn: {
      badge: "Түгээмэл асуултууд",
      title: "Ихэвчлэн асуудаг асуултууд",
      intro:
        "Доорх асуултуудаас хариугаа олж чадаагүй бол бидэнтэй шууд холбогдон өөрийн нөхцөл байдалд тохирсон зөвлөгөө аваарай.",
      faqs: [
        {
          q: "Consultation үнэгүй юу?",
          a: "Эхний 30 минутын онлайн/утасны consultation бүрэн үнэгүй. Цаашдын үйлчилгээ, материал бэлдэх ажлын төлбөрийг тусад нь тайлбарлаж өгнө.",
        },
        {
          q: "Визний амжилтын хувь хэд вэ?",
          a: "Сүүлийн жилүүдэд бидний ажилласан тохиолдлуудын 85%+ нь виз амжилттай гарсан. Гэхдээ визний эцсийн шийдвэрийг консул гаргадаг тул 100% баталгаа өгөх боломжгүй.",
        },
        {
          q: "Хэлний түвшин бага байвал яах вэ?",
          a: "TOPIK, IELTS, PTE гэх мэт шалгалтын түвшин бага бол эхлээд хэлний бэлтгэл, суурь курс санал болгодог. Таны зорилгод тохирсон шаталсан төлөвлөгөө гаргана.",
        },
        {
          q: "Ажил олоход тусална уу?",
          a: "Сурагч, оюутнуудын хувьд part-time ажил, төгссөний дараах ажлын байр хайх стратеги, CV/cover letter-ийг хамт бэлдэж өгнө.",
        },
      ],
    },
    en: {
      badge: "FAQ",
      title: "Frequently asked questions",
      intro:
        "If you cannot find your answer below, contact us directly and we’ll give advice tailored to your situation.",
      faqs: [
        {
          q: "Is the consultation free?",
          a: "The first 30 minutes of online or phone consultation is completely free. Any service and document preparation fees will be explained separately.",
        },
        {
          q: "What is your visa success rate?",
          a: "In recent years, over 85% of the visa cases we supported were approved. However, the final decision is always made by the embassy, so 100% guarantee is not possible.",
        },
        {
          q: "What if my language level is low?",
          a: "If your TOPIK, IELTS or PTE score is low, we usually start with language preparation or foundation courses and build a step-by-step plan towards your goal.",
        },
        {
          q: "Do you help with finding a job?",
          a: "For students we help with part-time jobs and, after graduation, strategies for full-time positions, including CV and cover letter preparation.",
        },
      ],
    },
    ko: {
      badge: "자주 묻는 질문",
      title: "많이 문의하시는 질문들",
      intro:
        "아래에서 원하는 답을 찾지 못하셨다면, 직접 문의해 주시면 고객님의 상황에 맞춘 상담을 도와드립니다.",
      faqs: [
        {
          q: "상담은 무료인가요?",
          a: "온라인·전화 상담 첫 30분은 완전 무료입니다. 이후 진행될 서비스 및 서류 준비 비용은 별도로 자세히 안내드립니다.",
        },
        {
          q: "비자 승인율은 어느 정도인가요?",
          a: "최근 몇 년간 저희가 도와드린 케이스의 85%+가 승인되었습니다. 다만 비자 최종 결정은 대사관에서 내리므로 100% 보장은 어렵습니다.",
        },
        {
          q: "언어 실력이 부족한데 괜찮을까요?",
          a: "TOPIK, IELTS, PTE 점수가 낮다면, 먼저 어학 및 기초 과정을 통해 단계적으로 목표에 도달할 수 있도록 로드맵을 설계합니다.",
        },
        {
          q: "일자리도 구해주나요?",
          a: "유학생의 경우 파트타임 일자리, 졸업 후에는 정규직 취업 전략과 함께 이력서·자기소개서 작성을 도와드립니다.",
        },
      ],
    },
  } as const;

  const t = copy[lang];
  const faqs = t.faqs;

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

      <section className="mt-8 space-y-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-foreground">
              <span>{item.q}</span>
              <span className="text-xs text-muted group-open:hidden">+</span>
              <span className="hidden text-xs text-muted group-open:inline">
                −
              </span>
            </summary>
            <p className="mt-2 text-xs text-muted">{item.a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}

