export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
        Legal
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
        Terms & Conditions
      </h1>
      <p className="mt-3 text-xs text-muted">
        Сүүлд шинэчилсэн огноо: 2025-01-01
      </p>

      <section className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
        <p>
          Энэхүү нөхцөл, журам нь GSWA агентлагийн вебсайт, үйлчилгээ, зөвлөгөөг
          ашиглахтай холбоотой хэрэглэгчийн үндсэн эрх, үүргийг тодорхойлно.
        </p>
        <h2 className="text-base font-semibold text-foreground">
          1. Үйлчилгээний хүрээ
        </h2>
        <p>
          Бид визний зөвлөгөө, боловсрол, хөдөлмөр зуучлалын чиглэлээр мэдээлэл,
          зөвлөгөө өгдөг бөгөөд эцсийн шийдвэрийг холбогдох улс орны консул,
          байгууллагууд гаргадаг.
        </p>
        <h2 className="text-base font-semibold text-foreground">
          2. Хариуцлагын хязгаар
        </h2>
        <p>
          Бид албан ёсны эх сурвалж дээр суурилсан мэдээлэл өгөхийг хичээдэг
          ч хууль, журам богино хугацаанд өөрчлөгдөх боломжтой тул бүх
          мэдээлэл 100% баталгаатай гэсэн утгатай биш юм.
        </p>
        <h2 className="text-base font-semibold text-foreground">
          3. Хувийн мэдээлэл
        </h2>
        <p>
          Таны хувийн мэдээллийг хэрхэн цуглуулах, ашиглах талаар{" "}
          <a href="/legal/privacy-policy" className="text-primary hover:underline">
            Privacy Policy
          </a>{" "}
          бодлогыг уншина уу.
        </p>
      </section>
    </main>
  );
}

