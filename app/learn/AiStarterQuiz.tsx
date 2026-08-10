"use client";

import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Copy, RotateCcw } from "lucide-react";
import styles from "./AiStarterQuiz.module.css";

type ProviderId = "chatgpt" | "claude" | "gemini" | "grok";
type Answer = { label: string; scores: Partial<Record<ProviderId, number>> };
type Question = { id: string; prompt: string; answers: Answer[] };

type Provider = {
  id: ProviderId;
  name: string;
  url: string;
  iconUrl: string;
  fallback: string;
  bestFor: string;
  note: string;
};

const providers: Provider[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    iconUrl: "https://chatgpt.com/favicon.ico",
    fallback: "C",
    bestFor: "A balanced first AI for learning, everyday questions, files, voice, and general building.",
    note: "A strong default if you want a broad, general-purpose starting point.",
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai/",
    iconUrl: "https://claude.ai/favicon.ico",
    fallback: "C",
    bestFor: "Long explanations, writing, reasoning through documents, and learning while you build.",
    note: "A strong fit if you like thoughtful, longer-form collaboration and explanation.",
  },
  {
    id: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com/",
    iconUrl: "https://gemini.google.com/favicon.ico",
    fallback: "G",
    bestFor: "People who already live in Google products and want their AI experience close to that ecosystem.",
    note: "A natural starting point when Gmail, Drive, Docs, and other Google tools are already your home base.",
  },
  {
    id: "grok",
    name: "Grok",
    url: "https://grok.com/",
    iconUrl: "https://grok.com/favicon.ico",
    fallback: "G",
    bestFor: "People especially interested in current internet conversation, trends, and the X ecosystem.",
    note: "A natural fit when live web context and the X ecosystem matter most to you.",
  },
];

const questions: Question[] = [
  {
    id: "ecosystem",
    prompt: "Where do you already spend most of your digital life?",
    answers: [
      { label: "Google — Gmail, Drive, Docs, Android", scores: { gemini: 4, chatgpt: 1 } },
      { label: "A mix of tools — I am not tied to one ecosystem", scores: { chatgpt: 3, claude: 2 } },
      { label: "I mostly want a focused AI workspace for thinking and building", scores: { claude: 4, chatgpt: 2 } },
      { label: "X / social feeds and what is happening right now matter a lot to me", scores: { grok: 4, chatgpt: 1 } },
    ],
  },
  {
    id: "goal",
    prompt: "What do you want AI to help with first?",
    answers: [
      { label: "A little of everything — learn, brainstorm, research, create, organize", scores: { chatgpt: 4, gemini: 1, claude: 1 } },
      { label: "Learn technical things, write, reason through documents, or build software", scores: { claude: 4, chatgpt: 2 } },
      { label: "Work alongside my Google mail, docs, files, and daily workflow", scores: { gemini: 4 } },
      { label: "Follow current conversation, news, trends, and social context", scores: { grok: 4 } },
    ],
  },
  {
    id: "style",
    prompt: "What kind of AI relationship sounds most useful?",
    answers: [
      { label: "An all-purpose assistant I can keep finding new uses for", scores: { chatgpt: 4, gemini: 1 } },
      { label: "A patient thinking partner that explains the why while we work", scores: { claude: 4, chatgpt: 1 } },
      { label: "Something that fits naturally beside the Google tools I already use", scores: { gemini: 4 } },
      { label: "Something closely connected to the live public conversation", scores: { grok: 4 } },
    ],
  },
  {
    id: "priority",
    prompt: "Which starting experience sounds most like you?",
    answers: [
      { label: "Give me one flexible assistant that can grow into lots of different jobs", scores: { chatgpt: 4, claude: 1 } },
      { label: "Give me a focused workspace for deeper back-and-forth thinking", scores: { claude: 4, chatgpt: 1 } },
      { label: "Meet me close to the Google tools and services I already use", scores: { gemini: 4 } },
      { label: "Keep me close to what is happening online and on X right now", scores: { grok: 4 } },
    ],
  },
];

const starterPrompt = `I am brand new to using AI as a serious tool. Ask me one question at a time about what I do, what I already know, what I want to learn or build, and how I like to learn. When you understand me, build a practical learning path and give me only the first three things to do.`;

function scoreQuiz(answers: Record<string, number>) {
  const scores: Record<ProviderId, number> = { chatgpt: 0, claude: 0, gemini: 0, grok: 0 };
  for (const question of questions) {
    const selected = answers[question.id];
    if (selected === undefined) continue;
    const weights = question.answers[selected]?.scores ?? {};
    for (const provider of providers) scores[provider.id] += weights[provider.id] ?? 0;
  }
  return providers
    .map((provider) => ({ ...provider, score: scores[provider.id] }))
    .sort((a, b) => b.score - a.score);
}

function ProviderMark({ provider }: { provider: Provider }) {
  return (
    <span className={styles.providerLogo} aria-hidden="true">
      <span>{provider.fallback}</span>
      <img src={provider.iconUrl} alt="" loading="lazy" />
    </span>
  );
}

export default function AiStarterQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [copied, setCopied] = useState(false);
  const ranked = useMemo(() => scoreQuiz(answers), [answers]);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const question = questions[questionIndex];
  const selectedAnswer = answers[question.id];
  const progress = showResult ? 100 : ((questionIndex + 1) / questions.length) * 100;

  const continueQuiz = () => {
    if (selectedAnswer === undefined) return;
    if (questionIndex === questions.length - 1) {
      setShowResult(true);
      return;
    }
    setQuestionIndex((current) => current + 1);
  };

  const restartQuiz = () => {
    setAnswers({});
    setQuestionIndex(0);
    setShowResult(false);
  };

  const copyStarterPrompt = async () => {
    try {
      await navigator.clipboard.writeText(starterPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className={styles.aiStarter}>
      <div className={styles.aiStarterIntro}>
        <span className={styles.aiStarterEyebrow}>Start here if you have no AI account yet</span>
        <h3>First, pick your AI.</h3>
        <p>
          You do not need the “best” model. You need one good assistant you will actually use. The concepts in this
          course transfer between products, so choose the one that fits your world and start talking to it today.
        </p>
      </div>

      <div className={styles.providerGrid}>
        {providers.map((provider) => (
          <article className={styles.providerCard} key={provider.id}>
            <div className={styles.providerHeader}>
              <ProviderMark provider={provider} />
              <div className={styles.providerName}>{provider.name}</div>
            </div>
            <p>{provider.bestFor}</p>
            <small>{provider.note}</small>
            <a href={provider.url} target="_blank" rel="noreferrer">Open {provider.name} ↗</a>
          </article>
        ))}
      </div>

      <div className={styles.workplaceRule}>
        <strong>Using AI for work?</strong>
        <p>
          If your employer already gives you an approved AI assistant, start there. Do not paste confidential,
          customer, company, credential, or private data into a personal AI account just to follow this course.
        </p>
      </div>

      <div className={styles.quizCard}>
        <div className={styles.quizHead}>
          <span>60-second chooser</span>
          <h3>Which one should I start with?</h3>
          <p>This is a fit quiz, not a benchmark. Pick the answer that sounds most like you.</p>
        </div>

        <div className={styles.quizProgressMeta}>
          <span>{showResult ? "Complete" : `Question ${questionIndex + 1} of ${questions.length}`}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className={styles.quizProgress} aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>

        {showResult ? (
          <div className={styles.quizResult}>
            <div className={styles.resultProvider}>
              <ProviderMark provider={winner} />
              <div>
                <span>Your starting point</span>
                <h4>{winner.name}</h4>
              </div>
            </div>
            <p>{winner.bestFor}</p>
            {runnerUp.score === winner.score && runnerUp.score > 0 ? (
              <small>You are nearly tied with {runnerUp.name}. Either is a sensible choice — pick one and start.</small>
            ) : (
              <small>You can switch later. The goal is to build the habit, not marry a provider.</small>
            )}
            <div className={styles.resultActions}>
              <a href={winner.url} target="_blank" rel="noreferrer">Start with {winner.name} ↗</a>
              <button type="button" onClick={restartQuiz}><RotateCcw size={15} /> Retake quiz</button>
            </div>
          </div>
        ) : (
          <fieldset className={styles.quizQuestion}>
            <legend><span>{questionIndex + 1}</span>{question.prompt}</legend>
            <div className={styles.quizAnswers}>
              {question.answers.map((answer, answerIndex) => (
                <button
                  type="button"
                  key={answer.label}
                  className={selectedAnswer === answerIndex ? styles.quizAnswerSelected : ""}
                  onClick={() => setAnswers((current) => ({ ...current, [question.id]: answerIndex }))}
                >
                  {answer.label}
                  {selectedAnswer === answerIndex && <Check size={17} />}
                </button>
              ))}
            </div>
            <div className={styles.quizNav}>
              <button
                type="button"
                className={styles.quizBack}
                disabled={questionIndex === 0}
                onClick={() => setQuestionIndex((current) => Math.max(0, current - 1))}
              >
                <ChevronLeft size={16} /> Back
              </button>
              <button
                type="button"
                className={styles.quizContinue}
                disabled={selectedAnswer === undefined}
                onClick={continueQuiz}
              >
                {questionIndex === questions.length - 1 ? "See my match" : "Continue"} <ChevronRight size={16} />
              </button>
            </div>
          </fieldset>
        )}
      </div>

      <div className={styles.firstConversation}>
        <span>Once your account is open</span>
        <h3>Do not explore every button. Start a conversation.</h3>
        <p>Paste this, or say it out loud:</p>
        <div className={styles.promptBox}>
          <button type="button" className={styles.copyButton} onClick={copyStarterPrompt}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied" : "Copy prompt"}
          </button>
          <blockquote>{starterPrompt}</blockquote>
        </div>
      </div>
    </section>
  );
}
