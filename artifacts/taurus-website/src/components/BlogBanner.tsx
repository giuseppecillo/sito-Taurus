import { BookOpen, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const GREEN = "#2d9b4e";
const NAVY = "#1e293b";
const BLOG_URL = "https://blog.taurusagsolution.com/auth";

export type BlogBannerVariant = "home" | "funzionalita" | "malattie" | "soluzioni";

export function BlogBanner({ variant }: { variant: BlogBannerVariant }) {
  const { t } = useLanguage();
  const content =
    variant === "home"
      ? { title: t.blog.title, text: t.blog.p, prompt: t.blog.prompt }
      : { title: t.blog.pages[variant].title, text: t.blog.pages[variant].p, prompt: null };

  return (
    <section
      id={variant === "home" ? "blog" : undefined}
      aria-labelledby={`blog-heading-${variant}`}
      className="scroll-mt-20 border-t border-border bg-white py-10 lg:py-14"
    >
      <div className="container mx-auto px-5 lg:px-12">
        <aside className="mx-auto max-w-4xl rounded-3xl border border-border bg-[#f7faf7] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div
                className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide"
                style={{ backgroundColor: `${GREEN}10`, borderColor: `${GREEN}30`, color: GREEN }}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.blog.badge}</span>
              </div>
              <h2
                id={`blog-heading-${variant}`}
                className="mb-2 text-xl font-bold sm:text-2xl"
                style={{ color: NAVY }}
              >
                {content.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {content.text}
              </p>
              {content.prompt && (
                <p className="mt-2 text-sm font-medium text-foreground/80">
                  {content.prompt}
                </p>
              )}
            </div>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
              style={{ borderColor: GREEN, color: GREEN }}
              data-testid={`link-blog-cta-${variant}`}
            >
              <span>{t.blog.cta}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
