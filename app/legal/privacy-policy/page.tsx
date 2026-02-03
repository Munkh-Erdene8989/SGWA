export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
        Legal
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-xs text-muted">
        Сүүлд шинэчилсэн огноо: 2025-01-01
      </p>

      <section className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
        <p>
          Энэхүү бодлого нь GSWA агентлаг өөрийн вебсайт, онлайн сувгуудаар
          дамжуулан авсан таны хувийн мэдээллийг хэрхэн цуглуулах, ашиглах,
          хадгалах, хамгаалах талаар тайлбарлана.
        </p>
        <h2 className="text-base font-semibold text-foreground">
          1. Цуглуулах мэдээлэл
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
          <li>Нэр, утасны дугаар, имэйл хаяг</li>
          <li>Үйлчилгээний төрөл, сонирхож буй улс</li>
          <li>Таны боловсрол, ажил мэргэжлийн товч мэдээлэл</li>
        </ul>
        <h2 className="text-base font-semibold text-foreground">
          2. Ашиглах зорилго
        </h2>
        <p>
          Виз, боловсрол, хөдөлмөр зуучлалын зөвлөгөө өгөх, consultation
          товлох, танд тохирох үйлчилгээний санал илгээхэд ашиглана.
        </p>
        <h2 className="text-base font-semibold text-foreground">
          3. Хуваалцах
        </h2>
        <p>
          Хувийн мэдээллийг гуравдагч этгээдэд зөвхөн таны зөвшөөрөлтэйгээр эсвэл
          хууль, журамд заасан тохиолдолд хуваалцана.
        </p>
      </section>
    </main>
  );
}

