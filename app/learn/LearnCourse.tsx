"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  ChevronDown,
  Copy,
} from "lucide-react";
import type { CourseModule, LessonPractice } from "@/lib/course-manifest";
import { courseParts, lessonHelpUrl, practicePrompt, projectStartUrl } from "@/lib/course-manifest";
import { courseLessons } from "@/lib/course-lessons";
import AiStarterQuiz from "./AiStarterQuiz";
import styles from "./learn.module.css";
import richStyles from "./RichLesson.module.css";

export type RichCourseCard = {
  title: string;
  html: string;
  kind: "intro" | "default" | "exercise" | "build" | "resource" | "safety";
};

type LearnCourseProps = {
  modules: CourseModule[];
  richLessons: Record<string, RichCourseCard[]>;
};

function isYouTube(url: string) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function youtubeEmbed(url: string) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes("youtu.be")
      ? parsed.pathname.replace("/", "")
      : parsed.searchParams.get("v");
    return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : url;
  } catch {
    return url;
  }
}

function addCopyControls(html: string) {
  return html
    .replace(
      /<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/gi,
      (quote) => `<div data-copy-wrap="true">${quote}<button type="button" data-copy-prompt="true" aria-label="Copy this prompt">Copy</button></div>`,
    )
    .replace(
      /<pre\b[^>]*data-copy-prompt-source="true"[^>]*>[\s\S]*?<\/pre>/gi,
      (code) => `<div data-copy-wrap="true">${code}<button type="button" data-copy-prompt="true" aria-label="Copy this prompt">Copy</button></div>`,
    );
}

function VideoStage({ module }: { module: CourseModule }) {
  if (module.videoUrl && isYouTube(module.videoUrl)) {
    return (
      <div className={styles.videoFrame}>
        <iframe
          src={youtubeEmbed(module.videoUrl)}
          title={`${module.number} ${module.title}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (module.videoUrl) {
    return (
      <div className={styles.videoFrame}>
        <video controls preload="metadata" src={module.videoUrl} />
      </div>
    );
  }

  return <p className={styles.lessonMeta}>A new video for this lesson is being made.</p>;
}

function LessonLab({ practice }: { practice: LessonPractice }) {
  const [status, setStatus] = useState("");
  const prompt = practicePrompt(practice);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Prompt copied");
    } catch {
      setStatus("Select the prompt below to copy it manually.");
    }
  }

  return (
    <details className={styles.lab}>
      <summary>
        <span className={styles.lessonKicker}>Try it next</span>
        <strong>{practice.title}</strong>
        <ChevronDown aria-hidden="true" size={20} />
      </summary>
      <div className={styles.labBody}>
        <p>{practice.setup}</p>
        {practice.resource && (
          <p><a href={practice.resource.url} download={practice.resource.download}>{practice.resource.label}</a></p>
        )}
        {practice.relatedResource && (
          <p><a href={practice.relatedResource.url}>{practice.relatedResource.label}</a></p>
        )}
        <div className={styles.labActions}>
          <button type="button" onClick={copyPrompt}>
            <Copy size={15} aria-hidden="true" /> Copy prompt
          </button>
          <span role="status">{status}</span>
        </div>
        <pre>{prompt}</pre>
        <p><strong>What to look for</strong> · {practice.expected}</p>
        <p><strong>Try a variation</strong> · {practice.variation}</p>
      </div>
    </details>
  );
}

function RichLessonCards({ cards }: { cards: RichCourseCard[] }) {
  const handleCopy = async (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>("[data-copy-prompt]");
    if (!button) return;

    const source = button.parentElement?.querySelector("blockquote, pre");
    const rawText = source?.textContent?.trim();
    if (!rawText) return;

    const text = rawText
      .replace(/^[“"]\s*/, "")
      .replace(/\s*[”"]$/, "")
      .trim();

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied ✓";
      window.setTimeout(() => {
        button.textContent = "Copy";
      }, 1800);
    } catch {
      button.textContent = "Select + copy";
    }
  };

  return (
    <div className={richStyles.richLesson} onClick={handleCopy}>
      {cards.map((card, index) => {
        const kindClass = richStyles[`richCard_${card.kind}` as keyof typeof richStyles] ?? "";
        return (
          <section
            key={`${card.title || "intro"}-${index}`}
            className={`${richStyles.richCard} ${kindClass}`}
          >
            {card.title && <h3>{card.title}</h3>}
            <div
              className={richStyles.richHtml}
              dangerouslySetInnerHTML={{ __html: addCopyControls(card.html) }}
            />
          </section>
        );
      })}
    </div>
  );
}

export default function LearnCourse({ modules, richLessons }: LearnCourseProps) {
  const [activeId, setActiveId] = useState(modules[0]?.id ?? "module-00");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && modules.some((item) => item.id === hash)) setActiveId(hash);
  }, [modules]);

  const activeIndex = Math.max(0, modules.findIndex((item) => item.id === activeId));
  const active = modules[activeIndex];
  const lesson = active ? courseLessons[active.number] : null;
  const richCards = active ? richLessons[active.number] ?? [] : [];
  const grouped = useMemo(
    () => courseParts.map((part) => ({ part, modules: modules.filter((item) => item.part === part) })),
    [modules],
  );

  const select = (id: string) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!active || !lesson) return null;

  const previous = activeIndex > 0 ? modules[activeIndex - 1] : null;
  const next = activeIndex < modules.length - 1 ? modules[activeIndex + 1] : null;

  return (
    <div className={styles.courseShell}>
      <div className={styles.courseLayout}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarTop}>
            <span>Modules</span>
            <strong>{String(activeIndex + 1).padStart(2, "0")} / {modules.length}</strong>
          </div>
          {grouped.map(({ part, modules: partModules }) => (
            <div className={styles.part} key={part}>
              <div className={styles.partLabel}>{part}</div>
              {partModules.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => select(item.id)}
                  className={`${styles.moduleButton} ${item.id === active.id ? styles.activeButton : ""}`}
                  aria-current={item.id === active.id ? "step" : undefined}
                >
                  <span>{item.number}</span>
                  <strong>{item.shortTitle}</strong>
                </button>
              ))}
            </div>
          ))}
        </aside>

        <article className={styles.lesson} id={active.id}>
          <header className={styles.lessonHead}>
            <div>
              <div className={styles.lessonKicker}>Module {active.number} · {active.part}</div>
              <h2>{active.title}</h2>
              <div className={styles.lessonMeta}>
                {active.videoUrl && active.durationLabel && <span><Clock3 size={14} /> {active.durationLabel} video</span>}
                <span><BookOpen size={14} /> Written guide and exercise</span>
              </div>
            </div>
          </header>

          <VideoStage module={active} />
          <LessonLab key={active.id} practice={active.practice} />
          {active.number === "00" && <AiStarterQuiz />}

          <div className={styles.readingIntro}>
            <div className={styles.readingLabel}><BookOpen size={15} /> Read the lesson</div>
            <p>{lesson.summary}</p>
          </div>

          <section className={styles.outcomes}>
            <div className={styles.sectionLabel}>By the end, you should be able to</div>
            <div className={styles.outcomeGrid}>
              {lesson.outcomes.map((outcome) => (
                <div key={outcome}><CheckCircle2 size={18} /><span>{outcome}</span></div>
              ))}
            </div>
          </section>

          {richCards.length ? (
            <RichLessonCards cards={richCards} />
          ) : (
            <div className={styles.lessonBody}>
              {lesson.sections.map((section, index) => (
                <section className={styles.textSection} key={section.title}>
                  <div className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</div>
                  <div>
                    <h3>{section.title}</h3>
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.bullets && (
                      <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
          )}

          <section className={styles.takeaway}>
            <span>Keep this</span>
            <blockquote>{lesson.takeaway}</blockquote>
          </section>

          <div className={styles.lessonSupport}>
            <a href={projectStartUrl}>Explore projects to try</a>
            <a href={lessonHelpUrl(active.number)}>Get help applying this lesson</a>
          </div>

          <div className={styles.lessonNav}>
            <button type="button" disabled={!previous} onClick={() => previous && select(previous.id)}>
              <ArrowLeft size={16} /><span>{previous ? `${previous.number} · ${previous.shortTitle}` : "Start"}</span>
            </button>
            <button type="button" disabled={!next} onClick={() => next && select(next.id)}>
              <span>{next ? `${next.number} · ${next.shortTitle}` : "Course complete"}</span><ArrowRight size={16} />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
