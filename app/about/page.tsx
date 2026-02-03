 "use client";

import { useI18n } from "@/lib/i18n";

export default function AboutPage() {
  const { lang } = useI18n();

  const copy = {
    mn: {
      badge: "Бидний тухай",
      storyTitle: "Манай түүх",
      story1:
        "2019 оноос хойш GSWA баг Солонгос, Австралид сурч, ажиллаж байсан бодит туршлагатай зөвлөхүүдийн баг болж нэгджээ. Бид эхний жилдээ хэдхэн оюутан, ажилтныг амжилттай зуучилж байсан бол өнөөдөр 1200+ клиент, 5+ жилийн салбарын туршлагатай агентлаг болсон.",
      story2:
        "Зөвхөн виз мэдүүлэх үйлчилгээ бус, тухайн хүний зорилго, санхүү, хэлний түвшинд суурилсан урт хугацааны төлөвлөгөө гаргаж өгдөг нь биднийг бусдаас ялгаруулдаг.",
      valuesTitle: "Үнэт зүйлс",
      teamAsideTitle: "Багийн товч танилцуулга",
      teamAsideIntro: "4–6 хүний бүрэлдэхүүнтэй мэргэжлийн зөвлөх баг:",
      teamAsideOutro:
        "Бид тун удахгүй багийн гишүүдийн зураг, LinkedIn холбоосыг энэ хэсэгт байршуулна.",
      values: [
        {
          title: "Ил тод байдал",
          body: "Бүх төлбөр, шаардлага, эрсдэлийг эхнээс нь нээлттэй тайлбарлана.",
        },
        {
          title: "Хариуцлага",
          body: "Клиентийн материал, мэдээллийг мэргэжлийн түвшинд хамгаалж, хугацаанд нь ажиллана.",
        },
        {
          title: "Чанартай зөвлөгөө",
          body: "Таамаг бус, албан ёсны эх сурвалж, бодит туршлага дээр үндэслэсэн зөвлөгөө өгнө.",
        },
        {
          title: "Урт хугацааны харилцаа",
          body: "Виз гарснаар дуусахгүй, очсоны дараах амьдрал, карьерыг нь ч дэмжинэ.",
        },
      ],
      teamList: [
        "Солонгост их сургууль, хэлний бэлтгэл төгссөн зөвлөх",
        "Австралийн их сургууль, TAFE төгссөн зөвлөх",
        "Виз, бичиг баримт, хууль эрх зүйн чиглэлийн мэргэжилтэн",
        "Карьер, ажил мэргэжлийн зөвлөх",
      ],
      intro:
        "GSWA нь Монгол залуучуудын Солонгос, Австралид сурч, ажиллаж, шинэ амьдрал цогцлоох мөрөөдлийг мэргэжлийн түвшинд дэмжих зорилготой боловсрол, хөдөлмөр зуучлалын агентлаг юм. Бид визний зөвлөгөө, сургууль болон мэргэжлийн чиглэл сонголт, ажлын байрны зуучлал, амьдралын зөвлөгөөг нэг цэгээс, цогц байдлаар хүргэнэ.",
    },
    en: {
      badge: "About us",
      storyTitle: "Our story",
      story1:
        "Since 2019, the GSWA team has brought together advisors with real study and work experience in Korea and Australia. In the beginning we helped only a few students and workers; today we have supported over 1200 clients with more than 5 years of industry experience.",
      story2:
        "What makes us different is that we do more than visa filing – we design long-term plans based on each person’s goals, finances and language level.",
      valuesTitle: "Our values",
      teamAsideTitle: "Meet our team",
      teamAsideIntro: "A professional advisory team of 4–6 members:",
      teamAsideOutro:
        "We will soon add team member photos and LinkedIn links in this section.",
      values: [
        {
          title: "Transparency",
          body: "We clearly explain all fees, requirements and risks from the very beginning.",
        },
        {
          title: "Responsibility",
          body: "We handle client documents and information professionally and on time.",
        },
        {
          title: "Quality advice",
          body: "Recommendations are based on official sources and real experience, not guesses.",
        },
        {
          title: "Long-term partnership",
          body: "Support does not end with the visa – we care about your life and career after arrival.",
        },
      ],
      teamList: [
        "Advisor who studied at a university / language school in Korea",
        "Advisor who graduated from an Australian university or TAFE",
        "Specialist in visa, documentation and regulations",
        "Career and employment advisor",
      ],
      intro:
        "GSWA is an education and employment agency dedicated to helping Mongolian youth study, work and build a new life in Korea and Australia. We provide visa consulting, school and major selection, job placement and life guidance in one place.",
    },
    ko: {
      badge: "회사 소개",
      storyTitle: "GSWA 이야기",
      story1:
        "2019년부터 GSWA 팀은 한국과 호주에서 실제 유학·취업을 경험한 컨설턴트들이 모여 시작되었습니다. 첫 해에는 소수의 학생과 근로자를 도왔지만, 지금은 1200명 이상의 고객을 지원한 5년 이상의 경력을 가진 에이전시로 성장했습니다.",
      story2:
        "단순 비자 신청 대행이 아니라, 각 개인의 목표·재정·언어 수준에 맞춘 장기적인 로드맵을 함께 설계한다는 점이 우리의 강점입니다.",
      valuesTitle: "핵심 가치",
      teamAsideTitle: "컨설턴트 팀 소개",
      teamAsideIntro: "4–6명으로 구성된 전문 컨설턴트 팀:",
      teamAsideOutro:
        "곧 이 섹션에 팀원 사진과 LinkedIn 링크를 추가할 예정입니다.",
      values: [
        {
          title: "투명성",
          body: "모든 비용, 요구사항, 리스크를 처음부터 솔직하게 안내합니다.",
        },
        {
          title: "책임감",
          body: "고객의 서류와 정보를 전문적으로, 기한 내에 처리합니다.",
        },
        {
          title: "전문적인 상담",
          body: "공식 자료와 실제 경험을 기반으로 조언을 제공합니다.",
        },
        {
          title: "장기적인 동행",
          body: "비자 발급으로 끝나지 않고, 도착 이후의 삶과 커리어까지 함께 고민합니다.",
        },
      ],
      teamList: [
        "한국 대학교·어학원을 졸업한 컨설턴트",
        "호주 대학교·TAFE 출신 컨설턴트",
        "비자·서류·법규 관련 전문가",
        "커리어 및 취업 컨설턴트",
      ],
      intro:
        "GSWA는 한국과 호주에서 유학·취업·이민을 꿈꾸는 몽골 청년들을 전문적으로 지원하는 유학·취업 컨설팅 에이전시입니다. 비자 상담, 학교·전공 선택, 일자리 연계, 현지 생활 안내까지 한 곳에서 제공합니다.",
    },
  } as const;

  const t = copy[lang];

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <section className="max-w-3xl space-y-5">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
          {t.badge}
        </p>
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Go Study & Work Abroad (GSWA)
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {t.intro}
        </p>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-[3fr,2fr] md:items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">
              {t.storyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{t.story1}</p>
            <p className="text-sm leading-relaxed text-muted">{t.story2}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              {t.valuesTitle}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {t.values.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border-subtle bg-surface p-4 text-sm shadow-sm"
                >
                  <h3 className="font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 text-sm shadow-sm">
          <h2 className="text-sm font-semibold text-foreground">
            {t.teamAsideTitle}
          </h2>
          <p className="text-xs text-muted">{t.teamAsideIntro}</p>
          <ul className="space-y-2 text-xs text-muted">
            {t.teamList.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="text-xs text-muted">{t.teamAsideOutro}</p>
        </aside>
      </section>
    </main>
  );
}

