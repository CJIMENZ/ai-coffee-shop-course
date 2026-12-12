export type CoursePart = "Foundations" | "Superpowers" | "Connect to the Real World" | "Build";

export type CodeLab = {
  title: string;
  repository: string;
  runtime: string;
  check: string;
  expected: string;
  task: string;
};

export type CourseModule = {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  part: CoursePart;
  description: string;
  videoUrl?: string;
  durationLabel?: string;
  lab?: CodeLab;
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
  options: Partial<Pick<CourseModule, "durationLabel" | "videoUrl" | "lab">> = {},
): CourseModule => ({
  id: `module-${number}`,
  number,
  slug: `module-${number}`,
  title,
  shortTitle,
  part,
  description,
  ...options,
});

export const courseModules: CourseModule[] = [
  module("00", "The Method", "The Method", "Foundations", "Learn the core loop: ask, do, save, automate, and ask again. Start with conversation before worrying about code.", {
    durationLabel: "5:02",
    videoUrl: "https://www.youtube.com/watch?v=dM-gNWHTUMQ",
  }),
  module("01", "What Is AI & How Does It Actually Work", "What Is AI?", "Foundations", "Build a useful mental model for LLMs, tokens, context windows, hallucinations, models, chatbots, and agents.", {
    durationLabel: "5:46",
    videoUrl: "https://www.youtube.com/watch?v=tK9l5dKVt90",
  }),
  module("02", "Set Up Your Toolkit", "Your Toolkit", "Foundations", "Get the small set of tools you need to learn by building instead of collecting random AI courses.", {
    durationLabel: "6:10",
    videoUrl: "https://www.youtube.com/watch?v=zIPZ6xO3rHs",
  }),
  module("03", "Talking to Claude", "Talking to AI", "Foundations", "Give AI better context, ask better questions, iterate in conversation, and turn errors into part of the curriculum.", {
    durationLabel: "6:44",
    videoUrl: "https://www.youtube.com/watch?v=hh1He5urjI4",
  }),
  module("04", "Memory: Making Claude Remember", "Memory", "Superpowers", "Move stable context out of one-off chats so your AI work compounds instead of restarting from zero.", {
    durationLabel: "4:16",
    videoUrl: "https://www.youtube.com/watch?v=R3ZSnj0Lh7s",
  }),
  module("05", "Skills: Teaching Claude Your Workflows", "Skills", "Superpowers", "Package repeatable instructions and workflows so useful work becomes reusable instead of re-prompted.", {
    durationLabel: "4:23",
    videoUrl: "https://www.youtube.com/watch?v=GZMao8E8uYE",
    lab: {
      title: "Retell a story in 18 seconds",
      repository: "skills-shelf",
      runtime: "Python 3.8+",
      check: "python3 tests/check_examples.py",
      expected: "The example checks pass. For your own version, add up the panel times and check the final pause.",
      task: "Read the narrated-storyboard skill and its example request. Retell the beetle story in four panels over 18 seconds. Keep the last four seconds silent. Show each panel’s timing and check that its spoken line fits.",
    },
  }),
  module("06", "Git & GitHub", "Git & GitHub", "Connect to the Real World", "Learn the minimum Git mental model needed to build safely with AI: repos, branches, commits, diffs, and pull requests.", {
    durationLabel: "4:26",
    videoUrl: "https://www.youtube.com/watch?v=SjtRwE3FA7s",
    lab: {
      title: "Review a Git diff before committing",
      repository: "codezilla-workflow-core",
      runtime: "Git, Node.js 22+ and npm",
      check: "npm ci\nnpm run verify",
      expected: "Verification passes. Your diff should show one changed test description and no changes to the assertions.",
      task: "Create a local practice branch. In tests/unit/workflow-service.test.ts, rename only the first test to make the stale approval case clearer. Show me the git diff and explain why a changed specification needs fresh approval. Leave the change uncommitted and do not push.",
    },
  }),
  module("07", "Connecting to Your Data", "Connect Your Data", "Connect to the Real World", "Connect AI-assisted projects to databases and real information without losing sight of permissions and safety.", {
    durationLabel: "4:10",
    videoUrl: "https://www.youtube.com/watch?v=zIyfpkLbpbs",
  }),
  module("08", "Talking to Your Data", "Talk to Your Data", "Connect to the Real World", "Turn schemas and data into useful questions, explanations, summaries, and decisions instead of raw queries.", {
    durationLabel: "4:45",
    videoUrl: "https://www.youtube.com/watch?v=-iycAleSuxU",
  }),
  module("09", "APIs, Tokens, OAuth & JWT", "APIs & Auth", "Connect to the Real World", "Understand how applications talk, how identity moves between systems, and what API keys, OAuth, tokens, and JWTs actually do.", {
    durationLabel: "4:49",
    videoUrl: "https://www.youtube.com/watch?v=7GCKH2X46DI",
    lab: {
      title: "Trace a chat request without an API key",
      repository: "ollama-local-workflows",
      runtime: "Python 3.10+",
      check: "python3 -m unittest -v",
      expected: "Both chat formats pass using a temporary local server. No model download or Ollama installation is needed.",
      task: "Trace a streamed request from local_chat.py through the test server in test_chat.py. Show the two POST paths and a sample JSON request using a fictional prompt. Explain what happens to chat history if the stream stops early. Use only the test server.",
    },
  }),
  module("10", "MCP: Giving Claude Hands", "MCP", "Build", "Move from an AI that can explain work to one that can safely use governed tools and connected systems.", {
    durationLabel: "4:09",
    videoUrl: "https://www.youtube.com/watch?v=LvsYPqpi5wM",
    lab: {
      title: "Find the limits of an MCP tool",
      repository: "agent-first-nonprofit-starter",
      runtime: "Node.js 24+ and npm",
      check: "npm ci\nnpm test",
      expected: "The tests pass. You can identify which tool creates a draft and who must approve publication.",
      task: "Read the MCP tool definitions and test/integration.test.js. Trace how the assistant could draft a new page for the fictional nonprofit. List the tool and scope it needs, then point to the test that checks whether it can publish. Do not change or publish any pages.",
    },
  }),
  module("11", "Building Bots & Agents", "Bots & Agents", "Build", "Learn when a chatbot is enough, when you need tools, and when a goal-directed agent is the right abstraction.", {
    durationLabel: "5:16",
    videoUrl: "https://www.youtube.com/watch?v=Mb547EJYcyw",
  }),
  module("12", "Build & Ship a Web App", "Ship a Web App", "Build", "Put the pieces together in a real web application and learn the path from local idea to something other people can use.", {
    durationLabel: "5:30",
    videoUrl: "https://www.youtube.com/watch?v=I46anvcXj-8",
  }),
  module("13", "Your Path Forward", "Your Path Forward", "Build", "Choose what to build next, keep the learning loop alive, and turn AI from a novelty into a durable capability.", {
    durationLabel: "5:46",
    videoUrl: "https://www.youtube.com/watch?v=__llJl9lqW8",
  }),
];
