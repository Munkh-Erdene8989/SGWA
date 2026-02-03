export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle/70 bg-background/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-foreground">
            Go Study & Work Abroad (GSWA)
          </p>
          <p className="max-w-md text-[11px]">
            Солонгос, Австрали руу боловсрол, хөдөлмөр зуучлалын мэргэжлийн
            зөвлөх агентлаг.
          </p>
          <p className="text-[11px]">
            © 2025 Global Dream Mongolia. Бүх эрх хуулиар хамгаалагдсан.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-2 text-[11px]">
            <a href="/legal/privacy-policy" className="hover:text-foreground">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="/legal/terms" className="hover:text-foreground">
              Terms
            </a>
          </div>
          <div className="flex gap-2 text-[11px]">
            <a href="#" className="hover:text-foreground">
              Facebook
            </a>
            <a href="#" className="hover:text-foreground">
              Instagram
            </a>
            <a href="#" className="hover:text-foreground">
              YouTube
            </a>
            <a href="#" className="hover:text-foreground">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

