export type CoursePart = "Foundations" | "Superpowers" | "Connect to the Real World" | "Build";

export type CourseModule = {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  part: CoursePart;
  description: string;
  compositionId: string;
  sourcePath: string;
  renderCommand: string;
  videoUrl?: string;
  durationLabel?: string;
  status: "source-ready" | "published";
};

export const courseParts: CoursePart[] = [
  "Foundations",
  "Superpowers",
  "Connect to the Real World",
  "Build",
];

const module = (
  number: string,
  title: string,
  shortTitle: string,
  part: CoursePart,
  description: string,
  options: Partial<Pick<CourseModule, "durationLabel" | "videoUrl" | "status">> = {},
): CourseModule => ({
  id: `module-${number}`,
  number,
  slug: `module-${number}`,
  title,
  shortTitle,
  part,
  description,
  compositionId: `module-${number}`,
  sourcePath: `ai-coffee-shop-module-${number}`,
  renderCommand: `cd ai-coffee-shop-module-${number} && npm run render`,
  status: "source-ready",
  ...options,
});

export const courseModules: CourseModule[] = [
  module("00", "The Method", "The Method", "Foundations", "Learn the core loop: ask, do, save, automate, and ask again. Start with conversation before worrying about code.", {
    durationLabel: "5:02",
    videoUrl: "https://www.youtube.com/watch?v=dM-gNWHTUMQ",
    status: "published",
  }),
  module("01", "What Is AI & How Does It Actually Work", "What Is AI?", "Foundations", "Build a useful mental model for LLMs, tokens, context windows, hallucinations, models, chatbots, and agents.", {
    durationLabel: "5:46",
    videoUrl: "https://www.youtube.com/watch?v=tK9l5dKVt90",
    status: "published",
  }),
  module("02", "Set Up Your Toolkit", "Your Toolkit", "Foundations", "Get the small set of tools you need to learn by building instead of collecting random AI courses.", {
    durationLabel: "6:10",
    videoUrl: "https://www.youtube.com/watch?v=zIPZ6xO3rHs",
    status: "published",
  }),
  module("03", "Talking to Claude", "Talking to AI", "Foundations", "Give AI better context, ask better questions, iterate in conversation, and turn errors into part of the curriculum.", {
    durationLabel: "6:44",
    videoUrl: "https://www.youtube.com/watch?v=hh1He5urjI4",
    status: "published",
  }),
  module("04", "Memory: Making Claude Remember", "Memory", "Superpowers", "Move stable context out of one-off chats so your AI work compounds instead of restarting from zero.", { durationLabel: "4:16" }),
  module("05", "Skills: Teaching Claude Your Workflows", "Skills", "Superpowers", "Package repeatable instructions and workflows so useful work becomes reusable instead of re-prompted.", { durationLabel: "4:23" }),
  module("06", "Git & GitHub", "Git & GitHub", "Connect to the Real World", "Learn the minimum Git mental model needed to build safely with AI: repos, branches, commits, diffs, and pull requests.", { durationLabel: "4:26" }),
  module("07", "Connecting to Your Data", "Connect Your Data", "Connect to the Real World", "Connect AI-assisted projects to databases and real information without losing sight of permissions and safety.", { durationLabel: "4:10" }),
  module("08", "Talking to Your Data", "Talk to Your Data", "Connect to the Real World", "Turn schemas and data into useful questions, explanations, summaries, and decisions instead of raw queries.", { durationLabel: "4:45" }),
  module("09", "APIs, Tokens, OAuth & JWT", "APIs & Auth", "Connect to the Real World", "Understand how applications talk, how identity moves between systems, and what API keys, OAuth, tokens, and JWTs actually do.", { durationLabel: "4:49" }),
  module("10", "MCP: Giving Claude Hands", "MCP", "Build", "Move from an AI that can explain work to one that can safely use governed tools and connected systems.", { durationLabel: "4:09" }),
  module("11", "Building Bots & Agents", "Bots & Agents", "Build", "Learn when a chatbot is enough, when you need tools, and when a goal-directed agent is the right abstraction.", { durationLabel: "5:16" }),
  module("12", "Build & Ship a Web App", "Ship a Web App", "Build", "Put the pieces together in a real web application and learn the path from local idea to something other people can use.", { durationLabel: "5:30" }),
  module("13", "Your Path Forward", "Your Path Forward", "Build", "Choose what to build next, keep the learning loop alive, and turn AI from a novelty into a durable capability.", { durationLabel: "5:46" }),
];

export const courseModuleById = Object.fromEntries(
  courseModules.map((item) => [item.id, item]),
) as Record<string, CourseModule>;
