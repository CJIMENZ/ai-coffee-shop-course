export type CoursePart = "Foundations" | "Superpowers" | "Connect to the Real World" | "Build";

export type LessonPractice = {
  title: string;
  setup: string;
  resource?: { label: string; url: string; download?: boolean };
  relatedResource?: { label: string; url: string };
  check?: string;
  expected: string;
  task: string;
  variation: string;
};

export const projectStartUrl = "https://cjimenz.github.io/CJIMENZ/start/";

const kitUrls = {
  "python-recipes": "https://github.com/CJIMENZ/python-recipes/tree/1e582dc13a37299af10d682310303a4b8488b43a",
  "streamlit-recipes": "https://github.com/CJIMENZ/streamlit-recipes/tree/148fb32194f096d68dd9ddaeb5ca272db81a24ff",
  "agent-workroom": "https://github.com/CJIMENZ/agent-workroom/tree/eb7dff30beea2189d247d670fe683a4ebad881e1",
  "retrieval-recipes": "https://github.com/CJIMENZ/retrieval-recipes/tree/206cdc948eb738201c19635d701ed2f25f4daad6",
  "nextjs-recipes": "https://github.com/CJIMENZ/nextjs-recipes/tree/9958ea58c3ddc568837874c56389247b8866f7d0",
};

export function lessonHelpUrl(number: string) {
  return `https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m${number}`;
}

export function practicePrompt({ resource, setup, task, check }: LessonPractice) {
  if (!check || !resource) return task;

  const pinnedSource = resource.url.match(/^(https:\/\/github\.com\/CJIMENZ\/([\w-]+))\/tree\/([0-9a-f]{40})$/);
  if (!pinnedSource) {
    return `${setup} The source is ${resource.url}.\n\n${task}\n\nFrom the project directory, run these checks and report what happened.\n\n${check}`;
  }

  const [, repository, directory, commit] = pinnedSource;
  return [
    setup,
    `git clone ${repository}.git\ncd ${directory}\ngit checkout --detach ${commit}`,
    "Read README.md and AGENTS.md. Run these commands from the repository root, then complete the task and report what happened.",
    check,
    task,
  ].join("\n\n");
}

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
  practice: LessonPractice;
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
  options: Pick<CourseModule, "durationLabel" | "videoUrl" | "practice">,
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
    durationLabel: "1:39",
    videoUrl: "https://www.youtube.com/watch?v=m5wZxmerRSA",
    practice: {
      title: "Make a plan you can start today",
      setup: "Attach the course companion in a chat. Use voice if you prefer.",
      resource: { label: "Download the course companion", url: "/ai-coffee-shop-course-companion.md", download: true },
      task: "Use the attached course companion to coach me. Ask one question at a time about my work, tools, experience and one task I want to improve. Then give me three actions I can take, beginning with one I can finish in 15 minutes. Give me a short checklist to save and reuse.",
      expected: "A saved three-step checklist tied to your own goal, with a first action you can finish today.",
      variation: "After trying the first action, report what happened and ask the AI to revise the next two.",
    },
  }),
  module("01", "What Is AI & How Does It Actually Work", "What Is AI?", "Foundations", "Build a useful mental model for LLMs, tokens, context windows, hallucinations, models, chatbots, and agents.", {
    durationLabel: "1:46",
    videoUrl: "https://www.youtube.com/watch?v=tFtuBvYtMOk",
    practice: {
      title: "See how context changes an answer",
      setup: "Open a new chat. The prompt includes a fictional note you can check yourself.",
      resource: { label: "Try the offline retrieval recipe", url: kitUrls["retrieval-recipes"] },
      task: "A workshop note reads: ‘The lanterns go in the blue locker beside the east gate.’ What time does the gate close? Answer using only the note. Quote any supporting words, and say when information is missing. Then tell a new volunteer where to return a lantern and explain which part of the prompt helped you answer.",
      expected: "The closing time is unknown. The return location is the blue locker beside the east gate, supported by the note.",
      variation: "Add ‘The east gate closes at 6 p.m.’ and ask the first question again. Check the new quote against the source.",
    },
  }),
  module("02", "Set Up Your Toolkit", "Your Toolkit", "Foundations", "Get the small set of tools you need to learn by building instead of collecting random AI courses.", {
    durationLabel: "1:47",
    videoUrl: "https://www.youtube.com/watch?v=H9IYTGSrSHc",
    practice: {
      title: "Check your Python workbench",
      setup: "Use a coding assistant in a new folder with Python and Git installed.",
      resource: { label: "Try a small Python project next", url: kitUrls["python-recipes"] },
      task: "Help me set up this practice folder for my operating system. Create and activate a Python virtual environment named .venv. Initialize Git and ignore .venv/ and .env. Install python-dotenv in the virtual environment, pin its version in requirements.txt, and create a hello.py that checks a fake setting from .env without printing its value. Show me which Python is running and check what Git is ignoring.",
      expected: "The active Python comes from .venv. Running hello.py confirms the setting loaded, and git check-ignore lists .env and .venv/.",
      variation: "Temporarily rename your fake .env and check that the script gives a clear missing-setting message.",
    },
  }),
  module("03", "Talking to Claude", "Talking to AI", "Foundations", "Give AI better context, ask better questions, iterate in conversation, and turn errors into part of the curriculum.", {
    durationLabel: "1:46",
    videoUrl: "https://www.youtube.com/watch?v=WNxyMdOdngg",
    practice: {
      title: "Turn a vague ask into a checkable result",
      setup: "In chat, start with ‘Summarize my workshop tasks.’ Then paste the fuller request.",
      task: "I need a two-line handoff for a workshop volunteer. My list is: check lights (done), lay out clay (open), test projector (open). List just the open tasks in their original order, one per line. Briefly explain how you checked that every open task is included.",
      expected: "The handoff lists ‘lay out clay’ and ‘test projector’ in that order. Compare it with the first reply to see where the extra context helped.",
      variation: "In the same chat, close the projector task and add ‘refill water (open)’. Ask for the updated two-line handoff.",
    },
  }),
  module("04", "Memory: Making Claude Remember", "Memory", "Superpowers", "Move stable context out of one-off chats so your AI work compounds instead of restarting from zero.", {
    durationLabel: "1:47",
    videoUrl: "https://www.youtube.com/watch?v=RJxZZ1aLeFU",
    practice: {
      title: "Carry a short briefing into a fresh chat",
      setup: "Use two new chats and a local text file. Start with the fictional details in the prompt.",
      task: "Draft a three-line project briefing I can save. I write volunteer handoffs, I prefer short checklists, and today’s workshop starts at 3 p.m. Separate durable details from this one event. Show the proposed file for review. Give me one test question to paste in a new chat, once with the file and once without it.",
      expected: "The briefing keeps the role and checklist preference. The fresh chat given the briefing uses those details without assuming a 3 p.m. start.",
      variation: "Add one durable preference that changes the result, such as including a named owner for each task. Try the same question again.",
    },
  }),
  module("05", "Skills: Teaching Claude Your Workflows", "Skills", "Superpowers", "Package repeatable instructions and workflows so useful work becomes reusable instead of re-prompted.", {
    durationLabel: "1:50",
    videoUrl: "https://www.youtube.com/watch?v=9SR3Z7KliNg",
    practice: {
      title: "Retell a story in 18 seconds",
      setup: "Use a local clone of skills-shelf with Python 3.8 or later.",
      resource: { label: "Open skills-shelf on GitHub", url: "https://github.com/CJIMENZ/skills-shelf" },
      check: "python3 tests/check_examples.py",
      expected: "The example checks pass. For your own version, add up the panel times and check the final pause.",
      task: "Read the narrated-storyboard skill and its example request. Retell the beetle story in four panels over 18 seconds. Keep the last four seconds silent. Show each panel’s timing and check that its spoken line fits.",
      variation: "Repeat with a six-second silent ending. Check whether the spoken lines still fit in the first 12 seconds.",
    },
  }),
  module("06", "Git & GitHub", "Git & GitHub", "Connect to the Real World", "Learn the minimum Git mental model needed to build safely with AI: repos, branches, commits, diffs, and pull requests.", {
    durationLabel: "1:27",
    videoUrl: "https://www.youtube.com/watch?v=GntOwEtZWPA",
    practice: {
      title: "Review a Git diff before committing",
      setup: "Use a local clone of codezilla-workflow-core with Git, Node.js 22 or later and npm.",
      resource: { label: "Open codezilla-workflow-core on GitHub", url: "https://github.com/CJIMENZ/codezilla-workflow-core" },
      check: "npm ci\nnpm run verify",
      expected: "Verification passes. Your diff should show one changed test description and no changes to the assertions.",
      task: "Create a local practice branch. In tests/unit/workflow-service.test.ts, rename only the first test to make the stale approval case clearer. Show me the git diff and explain why a changed specification needs fresh approval. Leave the change uncommitted and do not push.",
      variation: "After reviewing the diff, commit the wording change in your practice branch and find it again with git log -1 and git show --stat.",
    },
  }),
  module("07", "Connecting to Your Data", "Connect Your Data", "Connect to the Real World", "Connect AI-assisted projects to databases and real information without losing sight of permissions and safety.", {
    durationLabel: "1:28",
    videoUrl: "https://www.youtube.com/watch?v=vYUG0NZaxeU",
    practice: {
      title: "Query a local practice database",
      setup: "Use Python 3.10 or later. Clone the repository and check out the revision below.",
      resource: { label: "Open the SQL Explorer recipe", url: kitUrls["streamlit-recipes"] },
      check: "python3 -m reports --report summary --area workshop",
      task: "Trace the SQLite demo from demo_data.py through reports.py. Show me the area and minutes fields and point out where the area is passed as a parameter. Run the workshop summary and explain the result in one sentence.",
      expected: "The workshop CSV shows 3 tasks and 120 total minutes with no database account or Python packages required.",
      variation: "Rerun the summary with an area containing an apostrophe, such as maker's space. Check that it returns no matching rows without an SQL error.",
    },
  }),
  module("08", "Talking to Your Data", "Talk to Your Data", "Connect to the Real World", "Turn schemas and data into useful questions, explanations, summaries, and decisions instead of raw queries.", {
    durationLabel: "1:24",
    videoUrl: "https://www.youtube.com/watch?v=iVhyhnoWv_c",
    practice: {
      title: "Ask a question through a Streamlit app",
      setup: "Use Python 3.11 or later. Clone the repository and check out the revision below. Follow the README to create and activate a virtual environment for your shell.",
      resource: { label: "Open the Streamlit SQL Explorer", url: kitUrls["streamlit-recipes"] },
      relatedResource: { label: "Try offline retrieval with source citations", url: kitUrls["retrieval-recipes"] },
      check: "python3 -m pip install -r requirements.txt\npython3 -m streamlit run app.py",
      task: "Start the app and open the local URL. In the SQLite demo, choose Area summary, enter workshop and run the report. Find the SQL behind the answer and download the result as CSV. Compare the CSV with the table in the browser.",
      expected: "Both views show 3 workshop tasks and 120 total minutes. The query uses a placeholder for the area filter.",
      variation: "Switch to task details, cap the output at two rows and verify the exported CSV contains two records.",
    },
  }),
  module("09", "APIs, Tokens, OAuth & JWT", "APIs & Auth", "Connect to the Real World", "Understand how applications talk, how identity moves between systems, and what API keys, OAuth, tokens, and JWTs actually do.", {
    durationLabel: "1:41",
    videoUrl: "https://www.youtube.com/watch?v=gGIV6tL3c0o",
    practice: {
      title: "Trace a chat request without an API key",
      setup: "Use a local clone of ollama-local-workflows with Python 3.10 or later.",
      resource: { label: "Open ollama-local-workflows on GitHub", url: "https://github.com/CJIMENZ/ollama-local-workflows" },
      check: "python3 -m unittest -v",
      expected: "Both chat formats pass using a temporary local server. No model download or Ollama installation is needed.",
      task: "Trace a streamed request from local_chat.py through the test server in test_chat.py. Show the two POST paths, the request headers and a JSON body with a fictional prompt. Show where a bearer token would go if a service required one. Use a placeholder and keep the test local.",
      variation: "Find the test for an interrupted response. Trace what happens to chat history and explain how that differs from a rejected request.",
    },
  }),
  module("10", "MCP: Giving Claude Hands", "MCP", "Build", "Move from an AI that can explain work to one that can safely use governed tools and connected systems.", {
    durationLabel: "1:39",
    videoUrl: "https://www.youtube.com/watch?v=iMTGavxYciw",
    practice: {
      title: "Find the limits of an MCP tool",
      setup: "Use a local clone of agent-first-nonprofit-starter with Node.js 24 or later and npm.",
      resource: { label: "Open agent-first-nonprofit-starter on GitHub", url: "https://github.com/CJIMENZ/agent-first-nonprofit-starter" },
      relatedResource: { label: "Try the read-only workshop search MCP tool", url: kitUrls["nextjs-recipes"] },
      check: "npm ci\nnpm test",
      expected: "The tests pass. You can identify which tool creates a draft and who must approve publication.",
      task: "Read the MCP tool definitions and test/integration.test.js. Trace how the assistant could draft a new page for the fictional nonprofit. List the tool and scope it needs, then point to the test that checks whether it can publish. Do not change or publish any pages.",
      variation: "Trace the read-only client through the same test and identify which step it can perform before it needs more access.",
    },
  }),
  module("11", "Building Bots & Agents", "Bots & Agents", "Build", "Learn when a chatbot is enough, when you need tools, and when a goal-directed agent is the right abstraction.", {
    durationLabel: "1:39",
    videoUrl: "https://www.youtube.com/watch?v=GGk2cpd8c8A",
    practice: {
      title: "Watch a planner revise its decision",
      setup: "Use Python 3.10 or later. Clone the repository and check out the revision below.",
      resource: { label: "Open Agent Workroom", url: kitUrls["agent-workroom"] },
      check: "python3 -B workroom.py\npython3 -B -m unittest -v",
      task: "Run the local venue exercise. Trace round one from planner to checker to recorder, then explain what lets the recorder recommend a different venue in round two. Show me where the run stops and which check makes the recorder hold a recommendation when approval is missing.",
      expected: "The checker rejects the pavilion. The planner switches to the hall in round two and the recorder recommends it. Tests pass without a model or API key.",
      variation: "Run python3 -B workroom.py --stuck check. Compare the stop reason and both review decisions with the normal run.",
    },
  }),
  module("12", "Build & Ship a Web App", "Ship a Web App", "Build", "Put the pieces together in a real web application and learn the path from local idea to something other people can use.", {
    durationLabel: "1:41",
    videoUrl: "https://www.youtube.com/watch?v=GpgEE7GDmdE",
    practice: {
      title: "Build and preview a Next.js app",
      setup: "Use Node.js 24 and npm. Clone the repository and check out the revision below.",
      resource: { label: "Open the Next.js workshop catalog", url: kitUrls["nextjs-recipes"] },
      check: "npm ci\nnpm run verify\nnpm start",
      task: "Build the fictional workshop catalog, open its local production preview and filter for Sunday, Clay and tile. Open the matching workshop and trace which file provides the session data. Explain how someone could verify the same flow after deployment.",
      expected: "Verification passes. The app shows one result, Patterned tiles, and opens its Sunday 3 p.m. session details.",
      variation: "Edit one workshop title locally, rebuild, and check that the production preview shows the new title and can search for it.",
    },
  }),
  module("13", "Your Path Forward", "Your Path Forward", "Build", "Choose what to build next, keep the learning loop alive, and turn AI from a novelty into a durable capability.", {
    durationLabel: "1:45",
    videoUrl: "https://www.youtube.com/watch?v=7hs-sgzRSkQ",
    practice: {
      title: "Choose a capstone and run its first check",
      setup: "Reopen a practice folder from an earlier lesson, or use the course companion to choose one.",
      resource: { label: "Download the course companion", url: "/ai-coffee-shop-course-companion.md", download: true },
      task: "I want to improve one repetitive task. Ask who does it today and what would make the result useful. Help me choose one earlier course exercise as a starting point and define a version I can show in two weeks. Then give me a first step I can run today on fictional inputs, with a check that would prove it works.",
      expected: "A saved plan names one user, one outcome, one runnable first step and its check. Run the check and log what happened.",
      variation: "Try a second fictional input that should produce a different result. Use what you observe to choose the next milestone.",
    },
  }),
];
