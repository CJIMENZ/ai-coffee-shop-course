"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Film,
  ListChecks,
  Play,
} from "lucide-react";
import type { CourseModule } from "@/lib/course-manifest";
import { courseParts } from "@/lib/course-manifest";
import { courseLessons } from "@/lib/course-lessons";
import AiStarterQuiz from "./AiStarterQuiz";
import styles from "./learn.module.css";

type PublishedVideo = { videoUrl: string; youtubeVideoId: string; publishedAt?: string };

function isYouTube(url: string) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function youtubeEmbed(url: string) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes("youtu.be")
      ? parsed.pathname.replace("/", "")
      : parsed.searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : url;
  } catch {
    return url;
  }
}

function VideoStage({ module }: { module: CourseModule }) {
  if (module.videoUrl && isYouTube(module.videoUrl)) {
    return (
      <div className={styles.videoFrame}>
        <iframe
          src={youtubeEmbed(module.videoUrl)}
          title={`${module.number} ${module.title}`}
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

  return (
    <div className={styles.videoPlaceholder}>
      <div>
        <div className={styles.playOrb}><Play size={28} fill="currentColor" /></div>
        <span className={styles.lessonPill}>Video lesson coming soon</span>
        <h3>You can start with the written lesson now.</h3>
        <p>The complete walkthrough, examples, and hands-on exercise are directly below.</p>
      </div>
    </div>
  );
}

export default function LearnCourse({ modules }: { modules: CourseModule[] }) {
  const [activeId, setActiveId] = useState(modules[0]?.id ?? "module-00");
  const [published, setPublished] = useState<Record<string, PublishedVideo>>({});

  useEffect(() => {
    const refresh = () => {
      fetch("/api/course/public", { cache: "no-store" })
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => data?.videos && setPublished(data.videos))
        .catch(() => {});
    };
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const effectiveModules = useMemo(
    () => modules.map((module) => published[module.number]
      ? { ...module, videoUrl: published[module.number].videoUrl, status: "published" as const }
      : module),
    [modules, published],
  );

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && effectiveModules.some((item) => item.id === hash)) setActiveId(hash);
  }, [effectiveModules]);

  const activeIndex = Math.max(0, effectiveModules.findIndex((item) => item.id === activeId));
  const active = effectiveModules[activeIndex];
  const lesson = active ? courseLessons[active.number] : null;
  const grouped = useMemo(
    () => courseParts.map((part) => ({ part, modules: effectiveModules.filter((item) => item.part === part) })),
    [effectiveModules],
  );

  const select = (id: string) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!active || !lesson) return null;

  const previous = activeIndex > 0 ? effectiveModules[activeIndex - 1] : null;
  const next = activeIndex < effectiveModules.length - 1 ? effectiveModules[activeIndex + 1] : null;

  return (
    <div className={styles.courseShell}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>The AI Coffee Shop course</div>
        <h1>Watch it. Read it. <span>Try it.</span></h1>
        <p>
          Fourteen practical modules that move from using AI to building with it. Every lesson gives you the video,
          the written walkthrough, and something concrete to do before moving on.
        </p>
        <div className={styles.heroMeta}>
          <span><Film size={16} /> 14 modules</span>
          <span><Clock3 size={16} /> ~76 minutes of video</span>
          <span><ListChecks size={16} /> Hands-on exercises</span>
        </div>
      </section>

      <div className={styles.courseLayout}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarTop}>
            <span>Modules</span>
            <strong>{String(activeIndex + 1).padStart(2, "0")} / {effectiveModules.length}</strong>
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
                <span><Clock3 size={14} /> {active.durationLabel}</span>
                <span><BookOpen size={14} /> Video + written lesson</span>
              </div>
            </div>
          </header>

          <VideoStage module={active} />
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

          <div className={styles.lessonBody}>
            {lesson.sections.map((section, index) => (
              <section className={styles.textSection} key={section.title}>
                <div className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h3>{section.title}</h3>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <section className={styles.tryIt}>
            <div className={styles.tryHeader}>
              <span>Try it yourself</span>
              <h3>{lesson.tryIt.title}</h3>
              <p>{lesson.tryIt.intro}</p>
            </div>

            <div className={styles.steps}>
              {lesson.tryIt.steps.map((step, index) => (
                <div className={styles.step} key={`${step.title}-${index}`}>
                  <div className={styles.stepNumber}>{index + 1}</div>
                  <div className={styles.stepContent}>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                    {step.code && <pre><code>{step.code}</code></pre>}
                    {step.image && (
                      <figure className={styles.stepImage}>
                        <Image src={step.image.src} alt={step.image.alt} width={1400} height={788} />
                        {step.image.caption && <figcaption>{step.image.caption}</figcaption>}
                      </figure>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {lesson.tryIt.prompt && (
              <div className={styles.promptCard}>
                <span>Prompt to try</span>
                <p>{lesson.tryIt.prompt}</p>
              </div>
            )}

            <div className={styles.successCard}>
              <CheckCircle2 size={20} />
              <div><strong>What success looks like</strong><p>{lesson.tryIt.success}</p></div>
            </div>
          </section>

          <section className={styles.takeaway}>
            <span>Keep this</span>
            <blockquote>{lesson.takeaway}</blockquote>
          </section>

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

      <section className={styles.allModules}>
        <div className={styles.sectionHead}>
          <div className={styles.eyebrow}>All modules</div>
          <h2>The complete path</h2>
        </div>
        <div className={styles.moduleGrid}>
          {effectiveModules.map((item) => (
            <button type="button" onClick={() => select(item.id)} key={item.id}>
              <span className={styles.gridNumber}>{item.number}</span>
              <div>
                <small>{item.part} · {item.durationLabel}</small>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
