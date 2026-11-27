"use client";

import { useState, type SyntheticEvent } from "react";
import Link from "next/link";
import type { Lang } from "../lib/i18n";
import { CONTACT_EMAIL } from "../lib/content";
import { portfolio, WORKS, type PortfolioDict, type Tier } from "../lib/portfolio-content";
import { Nav } from "./Nav";
import { Ambience } from "./Ambience";
import { Footer } from "./Footer";

type Filter = "all" | Tier;
const FILTERS: Filter[] = ["all", "premium", "medium", "budget"];

/** Один ролик со звуком за раз: запуск одного останавливает остальные. */
function pauseOthers(event: SyntheticEvent<HTMLVideoElement>) {
  document.querySelectorAll<HTMLVideoElement>("video[data-work]").forEach((video) => {
    if (video !== event.currentTarget) video.pause();
  });
}

function Eyebrow({ children }: { children: string }) {
  return <div className="nav-link text-sage">{children}</div>;
}

function H2({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="font-display mt-3 text-balance text-[26px] font-extrabold tracking-[-0.02em] text-ink md:text-[34px]">
      {children}
    </h2>
  );
}

function WorkCard({ slug, t }: { slug: string; t: PortfolioDict }) {
  const work = WORKS.find((w) => w.slug === slug)!;
  const [title, text] = t.works[slug];
  return (
    <article id={`work-${slug}`} className="grid min-w-0 scroll-mt-28 content-start gap-2.5">
      <video
        data-work
        controls
        playsInline
        preload="none"
        poster={`/portfolio/posters/${slug}.jpg`}
        src={`/portfolio/videos/${slug}.mp4`}
        onPlay={pauseOthers}
        aria-label={title}
        className={[
          "block w-full rounded-2xl bg-forest",
          work.vertical ? "aspect-[9/16]" : "aspect-video",
          work.contain ? "object-contain" : "object-cover",
        ].join(" ")}
      />
      <h3 className="font-display mt-1 text-[16px] font-bold leading-snug text-ink">{title}</h3>
      <p className="text-[14px] leading-snug text-ink-soft/80">{text}</p>
      <div className="text-[12px] tabular-nums text-ink-soft/60">
        <span className="font-semibold text-sage">{t.tiers[work.tier]}</span> · {work.sec} {t.sec} · {work.format} ·{" "}
        {work.sound ? t.withSound : t.noSound}
      </div>
    </article>
  );
}

export function Portfolio({ lang }: { lang: Lang }) {
  const t = portfolio[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const [copyLabel, setCopyLabel] = useState(t.copy);

  const shown = WORKS.filter((w) => filter === "all" || w.tier === filter);
  const vertical = shown.filter((w) => w.vertical);
  const horizontal = shown.filter((w) => !w.vertical);

  function copyMail() {
    const select = () => {
      const node = document.getElementById("contact-mail");
      if (!node) return;
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopyLabel(t.selected);
    };
    try {
      navigator.clipboard.writeText(CONTACT_EMAIL).then(() => setCopyLabel(t.copied), select);
    } catch {
      select();
    }
  }

  return (
    <>
      <Ambience />
      <Nav lang={lang} />

      <main className="pt-28 md:pt-36">
        <section className="container-x grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr] md:gap-16">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="font-display mt-4 text-balance text-[34px] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink md:text-[58px]">
              {t.h1}
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-soft/85 md:text-[17px]">{t.lead}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {t.slate.map((item) => (
                <span key={item} className="rounded-full border border-ink/15 bg-white/40 px-3.5 py-1.5 text-[13px] text-ink-soft">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="mx-auto aspect-[9/16] w-full max-w-[290px] overflow-hidden rounded-[28px] border-[6px] border-forest bg-forest shadow-[0_30px_60px_-30px_rgba(14,42,16,0.55)]">
            <video
              src="/portfolio/videos/commercial.mp4"
              poster="/portfolio/posters/commercial.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={t.works.commercial[0]}
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        <section aria-labelledby="about" className="container-x mt-20 grid gap-8 border-t border-ink/12 pt-14 md:mt-28 md:grid-cols-2 md:gap-14">
          <div>
            <Eyebrow>{t.aboutEyebrow}</Eyebrow>
            <H2 id="about">{t.aboutTitle}</H2>
          </div>
          <div>
            {t.about.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-[15.5px] leading-relaxed text-ink-soft/85 first:mt-0">
                {paragraph}
              </p>
            ))}
            <dl className="mt-6 grid gap-3">
              {t.facts.map(([term, value]) => (
                <div key={term} className="grid grid-cols-[104px_1fr] gap-3 border-b border-ink/12 pb-3 text-[14.5px]">
                  <dt className="font-display text-[14px] font-bold text-sage">{term}</dt>
                  <dd className="text-ink-soft">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="kinds" className="container-x mt-20 md:mt-28">
          <Eyebrow>{t.kindsEyebrow}</Eyebrow>
          <H2 id="kinds">{t.kindsTitle}</H2>
          <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {t.kinds.map((kind) => (
              <div key={kind.title} className="grid content-start gap-1.5 border-t border-ink/12 py-5">
                <h3 className="font-display text-[17px] font-bold text-ink">{kind.title}</h3>
                <p className="text-[14.5px] leading-snug text-ink-soft/80">{kind.text}</p>
                <p className="text-[13px] text-ink-soft/60">
                  {t.examples}{" "}
                  {kind.ex.map((slug, i) => (
                    <span key={slug}>
                      {i > 0 ? ", " : ""}
                      <a
                        href={`#work-${slug}`}
                        onClick={() => setFilter("all")}
                        className="text-ink underline decoration-sage/60 underline-offset-[3px] hover:decoration-ink"
                      >
                        {t.works[slug][0]}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="works" className="container-x mt-20 md:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{t.worksEyebrow}</Eyebrow>
              <H2 id="works">{t.worksTitle}</H2>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.tiersEyebrow}>
              {FILTERS.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                  className={[
                    "rounded-full border px-4 py-2 text-[14px] font-semibold transition",
                    filter === value ? "border-forest bg-forest text-cream" : "border-ink/15 text-ink hover:border-ink/40",
                  ].join(" ")}
                >
                  {value === "all" ? t.all : t.tiers[value]}
                </button>
              ))}
            </div>
          </div>

          {vertical.length > 0 ? (
            <div className="mt-8">
              <div className="mb-4 text-[13px] font-semibold text-ink-soft/60">{t.vertical}</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {vertical.map((w) => (
                  <WorkCard key={w.slug} slug={w.slug} t={t} />
                ))}
              </div>
            </div>
          ) : null}

          {horizontal.length > 0 ? (
            <div className="mt-12">
              <div className="mb-4 text-[13px] font-semibold text-ink-soft/60">{t.horizontal}</div>
              <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
                {horizontal.map((w) => (
                  <WorkCard key={w.slug} slug={w.slug} t={t} />
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <section aria-labelledby="tiers" className="container-x mt-20 md:mt-28">
          <Eyebrow>{t.tiersEyebrow}</Eyebrow>
          <H2 id="tiers">{t.tiersTitle}</H2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {(["budget", "medium", "premium"] as Tier[]).map((tier) => (
              <div
                key={tier}
                className={[
                  "grid content-start gap-2 rounded-3xl p-6",
                  tier === "premium" ? "bg-forest text-cream" : "border border-ink/12 bg-white/45",
                ].join(" ")}
              >
                <h3 className={`font-display text-[20px] font-extrabold ${tier === "premium" ? "text-lime" : "text-ink"}`}>
                  {t.tiers[tier]}
                </h3>
                <p className={`text-[14.5px] leading-snug ${tier === "premium" ? "text-cream/85" : "text-ink-soft/85"}`}>
                  {t.tierText[tier][0]}
                </p>
                <p className={`text-[13px] ${tier === "premium" ? "text-cream/65" : "text-ink-soft/60"}`}>{t.tierText[tier][1]}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-ink-soft/70">{t.note}</p>
        </section>

        <section aria-labelledby="steps" className="container-x mt-20 md:mt-28">
          <Eyebrow>{t.stepsEyebrow}</Eyebrow>
          <H2 id="steps">{t.stepsTitle}</H2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {t.steps.map(([title, text], i) => (
              <li key={title} className="grid content-start gap-1.5 border-t-2 border-forest pt-4">
                <span className="font-display text-[28px] font-extrabold text-sage">{i + 1}</span>
                <b className="font-display text-[17px] text-ink">{title}</b>
                <span className="text-[14.5px] text-ink-soft/80">{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contact" className="mt-20 bg-forest text-cream md:mt-28">
          <div className="container-x grid gap-5 py-14 md:py-20">
            <div className="nav-link text-lime">{t.contactEyebrow}</div>
            <h2 id="contact" className="font-display text-balance text-[28px] font-extrabold tracking-[-0.02em] md:text-[42px]">
              {t.contactTitle}
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <span id="contact-mail" className="font-display select-all text-[19px] font-bold text-lime">
                {CONTACT_EMAIL}
              </span>
              <button
                type="button"
                onClick={copyMail}
                className="rounded-full border border-cream/40 px-4 py-2 text-[14px] font-semibold text-cream transition hover:border-cream"
              >
                {copyLabel}
              </button>
              <Link
                href={`/${lang}#top`}
                className="nav-link rounded-full bg-cream px-6 py-3 text-forest transition hover:bg-lime"
              >
                {t.cta}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
}
