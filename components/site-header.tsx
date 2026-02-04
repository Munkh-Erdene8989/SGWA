"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n, type Language } from "@/lib/i18n";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services/korea", key: "korea" },
  { href: "/services/australia", key: "australia" },
  { href: "/success-stories", key: "stories" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

const navLabels: Record<
  Language,
  Record<(typeof navItems)[number]["key"], string>
> = {
  mn: {
    home: "Нүүр",
    about: "Бидний тухай",
    korea: "Солонгос",
    australia: "Австрали",
    stories: "Амжилтын түүхүүд",
    blog: "Блог",
    contact: "Холбоо барих",
  },
  en: {
    home: "Home",
    about: "About",
    korea: "Korea Services",
    australia: "Australia Services",
    stories: "Success Stories",
    blog: "Blog",
    contact: "Contact",
  },
  ko: {
    home: "홈",
    about: "회사 소개",
    korea: "한국 서비스",
    australia: "호주 서비스",
    stories: "성공 사례",
    blog: "블로그",
    contact: "문의하기",
  },
};

const languageOptions: { code: Language; label: string; flag: string }[] = [
  { code: "mn", label: "Монгол", flag: "🇲🇳" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
];

type Theme = "light" | "dark";

export function SiteHeader() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("light");
  const { lang, setLang } = useI18n();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("gswa-theme") as Theme | null;
    const nextTheme = stored ?? "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme === "dark" ? "dark" : "";
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme === "dark" ? "dark" : "";
    window.localStorage.setItem("gswa-theme", nextTheme);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Image
                src="/LogoText.png"
                alt="GSWA logo"
                width={160}
                height={36}
                priority
                className="h-7 w-auto sm:h-8"
              />
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-medium text-muted md:flex">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition hover:text-foreground ${
                    active ? "text-foreground" : ""
                  }`}
                >
                  {navLabels[lang][item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((open) => !open)}
                className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-background px-2.5 py-1.5 text-[11px] font-medium text-muted shadow-sm transition hover:border-primary/60 hover:text-primary"
              >
                {languageOptions.find((l) => l.code === lang)?.flag ?? "🌐"}
                <span className="uppercase">
                  {lang === "mn" ? "MN" : lang === "en" ? "EN" : "KO"}
                </span>
              </button>
              {langOpen && (
                <div className="absolute right-0 z-40 mt-1 w-32 rounded-xl border border-border-subtle bg-surface p-1 text-[11px] shadow-lg">
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => {
                        setLang(option.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition hover:bg-primary-soft/60 ${
                        option.code === lang ? "text-primary" : "text-muted"
                      }`}
                    >
                      <span>{option.flag}</span>
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={toggleTheme}
              aria-label="Theme toggle"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-background text-xs text-muted shadow-sm transition hover:border-primary/60 hover:text-primary"
            >
              {theme === "dark" ? "☾" : "☼"}
            </button>
            <Link
              href="/contact"
              className="hidden items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-primary/90 sm:inline-flex"
            >
              Consultation
            </Link>
            {/* Mobile burger – always last, right-most */}
            <button
              type="button"
              aria-label="Toggle navigation"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-8 w-8 flex-col items-center justify-center rounded-full border border-border-subtle bg-background text-xs text-muted shadow-sm transition hover:border-primary/60 hover:text-primary md:hidden"
            >
              <span className="block h-[2px] w-3.5 rounded bg-current" />
              <span className="mt-[3px] block h-[2px] w-3.5 rounded bg-current" />
              <span className="mt-[3px] block h-[2px] w-3.5 rounded bg-current" />
            </button>
          </div>
        </div>

        {/* Mobile burger menu */}
        {mobileOpen && (
          <nav className="mt-2 flex flex-col gap-1 rounded-2xl border border-border-subtle bg-background/95 p-3 text-[13px] font-medium text-muted shadow-lg md:hidden">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 transition hover:bg-primary-soft/60 ${
                    active ? "text-primary" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{navLabels[lang][item.key]}</span>
                  {active && <span className="h-1 w-1 rounded-full bg-primary" />}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}

