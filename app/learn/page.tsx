import PublicNav from "@/app/components/PublicNav";
import { courseModules } from "@/lib/course-manifest";
import { getCourseRichLessons, type RichCourseCard } from "@/lib/course-rich-content";
import LearnCourse from "./LearnCourse";
import styles from "./learn.module.css";

export const metadata = {
  title: "Learn",
  description: "Fourteen practical modules from AI fundamentals to agents and shipping a web app.",
};

const learnerModules = courseModules.map((module) => ({
  id: module.id,
  number: module.number,
  slug: module.slug,
  title: module.title,
  shortTitle: module.shortTitle,
  part: module.part,
  description: module.description,
  videoUrl: module.videoUrl,
  durationLabel: module.durationLabel,
  status: module.status,
}));

const aiEngineeringLayersCard: RichCourseCard = {
  title: "Five layers of AI engineering",
  kind: "default",
  html: `<p>You have already touched most of these ideas separately. Here is a simple way to see how they stack when you move from chatting with AI to engineering systems with it.</p>
<p data-lesson-point="true"><strong>This is an AI Coffee Shop teaching model, not an official five-level industry standard.</strong> The individual ideas are real engineering disciplines; this framework gives you one picture for remembering how they relate.</p>
<p data-prompt-formula="true"><strong>Prompt</strong><span>→</span><strong>Context</strong><span>→</span><strong>Harness</strong><span>→</span><strong>Loop</strong><span>→</span><strong>Graph</strong></p>
<div data-prompt-recipe="true">
  <section><span>01</span><div><strong>Prompt engineering</strong><p><em>How you ask.</em> The instructions, goal, constraints, examples, tone, and output shape you give the model.</p><small>“Summarize these support tickets, group them by root cause, and show the top three patterns.”</small></div></section>
  <section><span>02</span><div><strong>Context engineering</strong><p><em>What the model can see right now.</em> Conversation history, files, retrieved data, memory, tool definitions, and results all compete for a finite context window.</p><small>The prompt is part of the context. Context engineering is the bigger problem: deciding what information deserves to be present for this decision.</small></div></section>
  <section><span>03</span><div><strong>Harness engineering</strong><p><em>What surrounds the model.</em> Tools, permissions, sandbox, filesystem, memory, approvals, tests, tracing, retries, and other runtime scaffolding determine what the model can safely do.</p><small>A coding model becomes far more useful when its harness can read a repo, edit files, run tests, inspect errors, use Git, and stop for approval.</small></div></section>
  <section><span>04</span><div><strong>Loop engineering</strong><p><em>How it keeps going — and how it stops.</em> Define the trigger, the think/act/observe cycle, what gets fed into the next turn, human checkpoints, completion criteria, timeouts, and hard limits.</p><small>Trigger → decide → use a tool → observe the result → decide again → final answer or stop condition.</small></div></section>
  <section><span>05</span><div><strong>Graph engineering</strong><p><em>How multiple agents or workflows coordinate.</em> Decide which specialists exist, what each owns, who can route or delegate to whom, and how state and results move between nodes.</p><small>A2A can provide a common protocol for independent agents to discover capabilities and exchange work; it is one way to connect nodes, not the entire graph design.</small></div></section>
</div>
<h3>How the layers stack</h3>
<ul>
  <li><strong>Prompt + context = a useful conversation.</strong> You ask well and give the model the right information.</li>
  <li><strong>Add a harness = a capable assistant.</strong> Now the model has governed hands, state, files, tools, and checks.</li>
  <li><strong>Add a loop = an agent.</strong> It can take an objective, act, inspect the result, recover, and continue until it reaches a defined stopping point.</li>
  <li><strong>Add a graph = a multi-agent system.</strong> Several agents or workflows can specialize, route, delegate, and collaborate.</li>
</ul>
<h3>The part beginners usually miss</h3>
<p>Better AI systems do not come only from a smarter model. A mediocre prompt with excellent context can beat a clever prompt with missing data. A strong model in a weak harness can be less useful than a smaller model with the right tools and tests. A powerful loop with no stop condition can waste money or cause damage. And a graph with ten agents is not automatically better than one good agent.</p>
<p data-lesson-point="true"><strong>Engineering is deciding where intelligence belongs.</strong> Put language in the prompt, information in the context, capability and safety in the harness, persistence in the loop, and specialization or delegation in the graph. Use only as much machinery as the problem actually needs.</p>`,
};

function addAiEngineeringLayers(richLessons: Record<string, RichCourseCard[]>) {
  const moduleEleven = richLessons["11"] ?? [];
  const exerciseIndex = moduleEleven.findIndex((card) => card.kind === "exercise");
  const insertAt = exerciseIndex >= 0 ? exerciseIndex : moduleEleven.length;

  return {
    ...richLessons,
    "11": [
      ...moduleEleven.slice(0, insertAt),
      aiEngineeringLayersCard,
      ...moduleEleven.slice(insertAt),
    ],
  };
}

export default function LearnPage() {
  const richLessons = addAiEngineeringLayers(getCourseRichLessons());

  return (
    <main className={styles.page}>
      <PublicNav />
      <LearnCourse modules={learnerModules as typeof courseModules} richLessons={richLessons} />
    </main>
  );
}
