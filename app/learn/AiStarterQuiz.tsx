"use client";

import { useMemo, useState } from "react";
import styles from "./AiStarterQuiz.module.css";

type ProviderId = "chatgpt" | "claude" | "gemini" | "grok";
type Answer = { label: string; scores: Partial<Record<ProviderId, number>> };
type Question = { id: string; prompt: string; answers: Answer[] };

type Provider = {
  id: ProviderId;
  name: string;
  url: string;
  bestFor: string;
  note: string;
};

const providers: Provider[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    bestFor: "A balanced first AI for learning, everyday questions, files, voice, and general building.",
    note: "A strong default if you are not already pulled toward another ecosystem.",
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai/",
    bestFor: "Long explanations, writing, reasoning through documents, and learning while you build.",
    note: "Many examples in this course use Claude, but the method works with any of these assistants.",
  },
  {
    id: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com/",
    bestFor: "People who already live in Google products and want their AI experience close to that ecosystem.",
    note: "A natural starting point when Gmail, Drive, Docs, and other Google tools are already your home base.",
  },
  {
    id: "grok",
    name: "Grok",
    url: "https://grok.com/",
    bestFor: "People especially interested in current internet conversation, trends, and the X ecosystem.",
    note: "Included so the chooser is not pretending the other major option does not exist; the course does not require a Grok account.",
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
    id: "course",
    prompt: "How closely do you want to follow the course examples?",
    answers: [
      { label: "Very closely — fewer translations while I am learning", scores: { claude: 4 } },
      { label: "I am comfortable translating the same idea between tools", scores: { chatgpt: 2, gemini: 2, grok: 1, claude: 1 } },
      { label: "I already use one of these — I mainly want to keep using it", scores: {} },
    ],
  },
];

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

export default function AiStarterQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const ranked = useMemo(() => scoreQuiz(answers), [answers]);
  const complete = questions.every((question) => answers[question.id] !== undefined);
  const winner = ranked[0];
  const runnerUp = ranked[1];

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
            <div className={styles.providerName}>{provider.name}</div>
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

        <div className={styles.quizQuestions}>
          {questions.map((question, questionIndex) => (
            <fieldset className={styles.quizQuestion} key={question.id}>
              <legend><span>{questionIndex + 1}</span>{question.prompt}</legend>
              <div className={styles.quizAnswers}>
                {question.answers.map((answer, answerIndex) => (
                  <button
                    type="button"
                    key={answer.label}
                    className={answers[question.id] === answerIndex ? styles.quizAnswerSelected : ""}
                    onClick={() => setAnswers((current) => ({ ...current, [question.id]: answerIndex }))}
                  >
                    {answer.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        {complete ? (
          <div className={styles.quizResult}>
            <span>Your starting point</span>
            <h4>{winner.name}</h4>
            <p>{winner.bestFor}</p>
            {runnerUp.score === winner.score && runnerUp.score > 0 ? (
              <small>You are nearly tied with {runnerUp.name}. Either is a sensible choice — pick one and start.</small>
            ) : (
              <small>You can switch later. The point of Module 00 is to build the habit, not marry a provider.</small>
            )}
            <a href={winner.url} target="_blank" rel="noreferrer">Start with {winner.name} ↗</a>
          </div>
        ) : (
          <div className={styles.quizPending}>Answer all four questions to get a starting recommendation.</div>
        )}
      </div>

      <div className={styles.firstConversation}>
        <span>Once your account is open</span>
        <h3>Do not explore every button. Start a conversation.</h3>
        <p>Paste this, or say it out loud:</p>
        <blockquote>
          I am brand new to using AI as a serious tool. Ask me one question at a time about what I do, what I already
          know, what I want to learn or build, and how I like to learn. When you understand me, build a practical
          learning path and give me only the first three things to do.
        </blockquote>
      </div>
    </section>
  );
}
