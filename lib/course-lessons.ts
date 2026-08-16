export type LessonImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type LessonStep = {
  title: string;
  text: string;
  code?: string;
  image?: LessonImage;
};

export type LessonSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type CourseLesson = {
  summary: string;
  outcomes: string[];
  sections: LessonSection[];
  tryIt: {
    title: string;
    intro: string;
    steps: LessonStep[];
    success: string;
    prompt?: string;
  };
  takeaway: string;
};

export const courseLessons: Record<string, CourseLesson> = {
  "00": {
    summary: "The fastest way to learn AI is not to memorize tools. It is to build a loop where AI learns your context while you learn the system: ask, do, save, automate, and ask again.",
    outcomes: [
      "Explain the ask → do → save → automate → ask again loop.",
      "Give AI enough context to build a learning path around your real job and goals.",
      "Use errors as teaching moments instead of only asking for fixes.",
      "Know when information belongs in memory and when a repeated process should become a skill.",
    ],
    sections: [
      {
        title: "Start with the conversation",
        paragraphs: [
          "Before code, APIs, agents, or deployment, learn how to have a useful working conversation with AI. Generic courses start from an imaginary average student. AI can start from your exact role, tools, gaps, and destination.",
          "Voice is especially useful because people naturally provide more context when they talk. Short polished prompts often remove the messy details that actually matter: what you do every day, where you get stuck, and what you wish you could build.",
        ],
      },
      {
        title: "Give it four pieces of context",
        paragraphs: [
          "Tell the AI who you are, what you already know, where you want to go, and how you prefer to learn. That turns “teach me AI” into a personalized curriculum.",
        ],
        bullets: [
          "Your role and the real tools you use.",
          "Your honest skill level — including what still feels uncomfortable.",
          "A concrete destination with enough detail to picture the result.",
          "A learning preference, such as hands-on work instead of long reading assignments.",
        ],
      },
      {
        title: "Learn in the friction",
        paragraphs: [
          "Keep narrating while you work. Ask what failed, why a step matters, what changed, and how to verify the result. The best teaching usually happens while something is broken, not after the finished answer looks obvious.",
          "When an error appears, do not only ask for the fix. Ask what layer produced the error, what it means, what the safest next test is, and how you will know the problem is actually resolved.",
        ],
      },
      {
        title: "Make the learning compound",
        paragraphs: [
          "Stable facts belong in memory so you do not restart from zero every day. Repeated workflows belong in skills so you do not rewrite the same instructions every week.",
          "Your learning plan should also stay alive. Periodically tell the AI what has become easy, remove lessons you no longer need, and ask for the next practical challenge.",
        ],
      },
    ],
    tryIt: {
      title: "Build your personal AI learning plan",
      intro: "Spend five honest minutes describing where you are today. Do not try to sound technical.",
      steps: [
        { title: "Describe your work", text: "Tell the AI your role, the tools you use, and the kinds of questions or problems people bring to you." },
        { title: "Calibrate your skill level", text: "Say what you can already do and what still feels shaky. The goal is calibration, not impressing the model." },
        { title: "Name the destination", text: "Describe one thing you would genuinely like to build or automate in the next three to six months." },
        { title: "Ask for the path", text: "Ask for an ordered, hands-on lesson plan where each step builds on the previous one." },
        { title: "Start immediately", text: "Ask for only the first three setup steps and begin doing them. Bring every error back into the conversation." },
      ],
      prompt: "Here is who I am, what I do, what I already know, and what I want to build. Create a practical learning path from where I am today to that goal. Order it so each step builds on the last. I learn best by doing. Give me only the first three steps to start.",
      success: "You finish with a personalized path and one concrete next action instead of a giant list of AI topics.",
    },
    takeaway: "AI is most useful as a learning loop, not a one-shot answer machine.",
  },
  "01": {
    summary: "You do not need the math behind modern AI to use it well, but you do need a mental model that explains tokens, context, models, hallucinations, chatbots, tools, and agents.",
    outcomes: [
      "Explain an LLM as a model that predicts useful continuations from context.",
      "Understand tokens and why context windows have limits.",
      "Separate the model from the application wrapped around it.",
      "Recognize hallucinations and know when verification matters.",
    ],
    sections: [
      {
        title: "The model is not a database",
        paragraphs: [
          "A large language model learns patterns from enormous amounts of text and other data. When you send a prompt, it does not search a perfect internal encyclopedia. It generates the next useful piece of output based on the context it has.",
          "That is why the same system can write code, summarize a document, explain a concept, and still confidently invent a fact. Fluency and truth are different properties.",
        ],
      },
      {
        title: "Tokens and context",
        paragraphs: [
          "Models process text as tokens — small chunks that can be words, parts of words, punctuation, or symbols. Your prompt, prior messages, attached documents, tool results, and the answer all consume context.",
          "A context window is the amount of information the model can actively consider at once. More context can help, but irrelevant context can also make the answer worse. Good AI work is partly the art of giving the right context, not simply the most context.",
        ],
      },
      {
        title: "Model, chatbot, assistant, agent",
        paragraphs: [
          "The model is the reasoning engine. A chatbot is an interface around it. An assistant may add memory, files, search, or tools. An agent adds a loop that can choose actions, observe results, and continue toward a goal.",
          "Keeping these layers separate makes later concepts — APIs, MCP, authentication, and agents — much easier to understand.",
        ],
      },
      {
        title: "Hallucinations are a design constraint",
        paragraphs: [
          "Treat generated answers as proposals when the cost of being wrong matters. Ask for sources, inspect the underlying data, run tests, compare against known examples, and keep a human approval step around consequential actions.",
        ],
      },
    ],
    tryIt: {
      title: "Test the mental model",
      intro: "Use the AI itself to see where prediction, context, and verification show up in normal conversation.",
      steps: [
        { title: "Ask for an explanation", text: "Ask the model to explain a topic you know well in plain language." },
        { title: "Change the context", text: "Tell it your role and skill level, then ask for the explanation again. Notice how the same model produces a different answer from better context." },
        { title: "Challenge one claim", text: "Pick a factual claim from the answer and ask how it knows, what could make it wrong, and how you could verify it independently." },
        { title: "Identify the layer", text: "Ask whether a feature you are using — memory, web search, file upload, or a tool — belongs to the model itself or to the application around it." },
      ],
      success: "You can explain why a polished AI answer can still need verification, and you can separate the model from the product wrapped around it.",
    },
    takeaway: "A useful mental model is more valuable than memorizing AI vocabulary.",
  },
  "02": {
    summary: "Turn your computer into a small AI workshop with four core pieces: an editor, a language, version control, and an AI coding partner.",
    outcomes: [
      "Install and recognize VS Code, Python, Git, GitHub, and Claude Code.",
      "Use a terminal for basic navigation without treating it as magic.",
      "Create a Python virtual environment and record dependencies.",
      "Keep credentials out of source code with .env and .gitignore.",
    ],
    sections: [
      {
        title: "Your four tools",
        paragraphs: [
          "VS Code is the workbench. Python is the language. Git and GitHub preserve history. Claude is the collaborator that can explain, edit, run, and debug beside you.",
          "If you come from SQL or BI, think of VS Code as a flexible SSMS, Python as a language with much broader reach than T-SQL, Git as control-Z with permanent history, and Claude as a colleague who can work across all three.",
        ],
      },
      {
        title: "The terminal is just another interface",
        paragraphs: [
          "The terminal looks intimidating because it is unfamiliar, not because it is inherently complicated. A few commands are enough to get started: ask where you are, list what is around you, and move into another folder.",
        ],
        bullets: ["pwd — where am I?", "ls (or dir on Windows) — what is here?", "cd folder-name — move into this folder"],
      },
      {
        title: "Each project gets its own toolbox",
        paragraphs: [
          "A Python virtual environment prevents every project on your computer from sharing one giant pile of packages. The conventional folder name is .venv. Activate it before installing project dependencies.",
          "After installing packages, requirements.txt records the versions so the environment can be recreated later.",
        ],
      },
      {
        title: "Start the security habit now",
        paragraphs: [
          "Never put a database password, API key, or token directly in committed code. Put local secrets in a .env file, load them at runtime, and make sure .env is listed in .gitignore.",
          "The pattern is simple: secrets in .env, .env in .gitignore, never real secrets in the repository.",
        ],
      },
    ],
    tryIt: {
      title: "Set up a clean practice project",
      intro: "Do this in a throwaway practice folder. These steps are intentionally small so future screenshots can sit directly underneath each one.",
      steps: [
        { title: "Install the tools", text: "Install VS Code, Python, Git, create a GitHub account, and install Claude Code. Verify each install before moving on." },
        { title: "Create a project folder", text: "Create a folder named coffee-shop-practice and open it in VS Code.", code: "mkdir coffee-shop-practice\ncd coffee-shop-practice" },
        { title: "Create a virtual environment", text: "Give this project its own Python environment.", code: "python -m venv .venv" },
        { title: "Activate it", text: "Activate .venv using the command appropriate for your operating system, then confirm the terminal shows the environment is active." },
        { title: "Install two packages", text: "Install python-dotenv and pandas, then save the dependency versions.", code: "pip install python-dotenv pandas\npip freeze > requirements.txt" },
        { title: "Protect secrets", text: "Create .env with a fake password and add .env plus .venv to .gitignore. Never use a real credential for this exercise." },
        { title: "Read the fake secret", text: "Create hello.py that loads the fake environment variable and prints only a safe confirmation that it was found — not the secret itself." },
      ],
      success: "The script runs inside .venv, requirements.txt exists, and your fake .env value never appears in Git-tracked files.",
    },
    takeaway: "You are not trying to memorize setup commands; you are building familiarity with a repeatable project pattern.",
  },
  "03": {
    summary: "Better AI work usually comes from better context, clearer destinations, and tighter iteration — not from finding a magical prompt formula.",
    outcomes: [
      "Give the model role, goal, context, constraints, and examples when they matter.",
      "Turn vague requests into concrete destinations.",
      "Iterate through plans, drafts, tests, and corrections instead of demanding perfection in one prompt.",
      "Ask the model to explain its changes so you keep learning while it works.",
    ],
    sections: [
      {
        title: "Context beats clever wording",
        paragraphs: [
          "The AI cannot see the situation in your head. Tell it what you are working on, why it matters, what has already been tried, what constraints are real, and what a useful result looks like.",
          "You do not need to stuff every prompt with a template. Add the pieces that reduce ambiguity for the task in front of you.",
        ],
      },
      {
        title: "Ask for a destination, not a vibe",
        paragraphs: [
          "“Make this better” forces the model to guess. “Make this understandable to a new analyst in five minutes, keep the technical detail, and end with three actions” gives the work a shape that can be evaluated.",
        ],
      },
      {
        title: "Work in passes",
        paragraphs: [
          "For larger work, ask for a plan first. Correct the plan while changes are cheap. Then build a small piece, inspect it, run it, and continue. This creates checkpoints where you can catch misunderstandings before they become a large rewrite.",
        ],
      },
      {
        title: "Keep asking why",
        paragraphs: [
          "When the model changes code, configuration, or a workflow, ask what changed and why. If it fixes an error, ask what the error meant. You are using AI to accelerate the work and the learning at the same time.",
        ],
      },
    ],
    tryIt: {
      title: "Turn a weak request into a working conversation",
      intro: "Pick a real small task you would normally ask AI to do.",
      steps: [
        { title: "Write the lazy version", text: "Write the short prompt you would normally send, such as “help me build a dashboard.”" },
        { title: "Add the missing context", text: "Add who the user is, what data or tools are involved, what problem the dashboard solves, and any non-negotiable constraints." },
        { title: "Define done", text: "Describe what you should be able to see or do when the task is complete." },
        { title: "Ask for a plan first", text: "Have the AI propose the ordered steps and questions it still needs answered before doing the work." },
        { title: "Build one checkpoint", text: "Approve only the first small step, inspect the result, and ask the AI to explain what changed." },
      ],
      success: "The conversation feels like guided collaboration rather than repeated attempts to guess the perfect prompt.",
    },
    takeaway: "Prompting is mostly the discipline of removing ambiguity and keeping feedback loops short.",
  },
  "04": {
    summary: "Memory moves durable context out of one-off conversations so the AI can start future work with the facts that rarely change.",
    outcomes: [
      "Separate stable memory from temporary task context.",
      "Decide what information is worth saving.",
      "Keep memories concise, current, and free of secrets.",
      "Instruct an AI to interview you, draft a proposed memory, and wait for approval before saving it.",
      "Use memory to reduce repeated explanation without making stale assumptions invisible.",
    ],
    sections: [
      {
        title: "Not every message belongs in memory",
        paragraphs: [
          "A conversation contains lots of temporary details. Memory should contain the facts that are likely to help again: your role, normal tools, preferences, recurring constraints, project conventions, and decisions that should survive the current chat.",
        ],
      },
      {
        title: "Stable versus temporary context",
        paragraphs: [
          "“I prefer concise explanations with examples” is stable. “This CSV is in my Downloads folder today” is temporary. Stable context belongs in memory; temporary context belongs in the current task.",
        ],
      },
      {
        title: "Memory needs maintenance",
        paragraphs: [
          "A wrong memory is worse than no memory because it silently biases future work. Review important memories, remove facts that are no longer true, and avoid saving guesses as facts.",
          "Do not treat memory as a credential vault. Passwords, API keys, tokens, private keys, and sensitive values belong in purpose-built secret storage.",
        ],
      },
    ],
    tryIt: {
      title: "Create your first useful memory set",
      intro: "Let your AI do the interviewing and drafting. Your job is to review what deserves to survive into future sessions.",
      steps: [
        { title: "Ask for an interview", text: "Tell your AI to ask one question at a time about your role, tools, working style, recurring goals, project conventions, and safety boundaries." },
        { title: "Have it separate the context", text: "Ask it to distinguish durable facts from temporary details that are only true for today’s task or file." },
        { title: "Review before saving", text: "Require the AI to show you the proposed memory first. Edit or reject anything inaccurate, unnecessary, assumed, or sensitive." },
        { title: "Approve and save", text: "After review, save the approved version using your product’s memory feature or a short project briefing file." },
        { title: "Test it fresh", text: "Start a new conversation and ask a familiar question. If the first answer is not clearly more relevant, tighten the memory and test again." },
      ],
      success: "A fresh conversation can begin with useful context without you pasting the same biography and tool list again.",
    },
    takeaway: "Good memory is small, durable, reviewable context — not a transcript archive.",
  },
  "05": {
    summary: "A skill is a reusable workflow: the instructions, checks, inputs, and expected output for work you want the AI to perform consistently.",
    outcomes: [
      "Recognize when a repeated prompt should become a reusable skill.",
      "Define inputs, steps, checks, and outputs for a workflow.",
      "Keep skills narrow enough to test and maintain.",
      "Improve a skill from real failures instead of endlessly rewriting prompts.",
    ],
    sections: [
      {
        title: "From prompt to procedure",
        paragraphs: [
          "If you explain the same process repeatedly — review this file, extract these fields, run these checks, produce this format — you have discovered a candidate skill.",
          "The valuable part is not the name of the skill. It is making the process explicit enough that another person or model could follow it consistently.",
        ],
      },
      {
        title: "A useful skill has boundaries",
        paragraphs: [
          "Define what goes in, what steps happen, what checks must pass, and what comes out. Also say what the skill should not do and when it should stop to ask a human.",
        ],
        bullets: ["Inputs", "Ordered process", "Validation checks", "Expected output", "Stop/approval conditions"],
      },
      {
        title: "Improve from evidence",
        paragraphs: [
          "Run the skill on real examples. When it fails, capture the failure mode and update the procedure. Over time the skill becomes organizational knowledge instead of one person’s memory of how the work is usually done.",
        ],
      },
    ],
    tryIt: {
      title: "Package one repeated workflow",
      intro: "Choose something you have asked AI to do more than twice.",
      steps: [
        { title: "Name the outcome", text: "Write one sentence describing what the workflow should produce." },
        { title: "List the inputs", text: "Identify the files, fields, context, or decisions the workflow needs before it can start." },
        { title: "Write the steps", text: "Describe the ordered procedure as if you were training a new teammate." },
        { title: "Add checks", text: "Write down how you know the result is complete and what conditions should cause the workflow to stop." },
        { title: "Test twice", text: "Run the procedure on two different examples and update it based on what breaks." },
      ],
      success: "You have a small workflow that can be reused without reconstructing the prompt from memory each time.",
    },
    takeaway: "Skills turn repeated explanation into reusable operating knowledge.",
  },
  "06": {
    summary: "Git gives AI-assisted development a safety net. You can see exactly what changed, isolate experiments, and return to known-good versions instead of treating every edit as permanent.",
    outcomes: [
      "Understand repositories, commits, branches, diffs, and pull requests.",
      "Inspect AI changes before accepting them.",
      "Use a branch to isolate an experiment from the main version.",
      "Create a small commit with a meaningful message.",
    ],
    sections: [
      {
        title: "A repository is the project plus its history",
        paragraphs: [
          "Git watches files in a project and records intentional snapshots called commits. A commit is not a backup of your entire computer; it is a named point in the history of one repository.",
        ],
      },
      {
        title: "Branches make experiments cheap",
        paragraphs: [
          "A branch lets you change the project without immediately changing the main version. That makes it a natural boundary for AI-assisted work: let the model make a focused change, inspect the diff, test it, then decide whether to merge it.",
        ],
      },
      {
        title: "The diff is where review happens",
        paragraphs: [
          "A diff shows additions and removals. You do not need to understand every programming detail to ask useful questions: why was this file touched, is this change related to the request, did any credential appear, and what test proves the behavior still works?",
        ],
      },
      {
        title: "GitHub adds collaboration",
        paragraphs: [
          "Git runs locally. GitHub hosts repositories and adds pull requests, reviews, issues, and Actions. A pull request is a proposal to merge one set of changes into another — a useful checkpoint for both humans and AI.",
        ],
      },
    ],
    tryIt: {
      title: "Make a safe change on a branch",
      intro: "Use your coffee-shop-practice folder from Module 02 or another throwaway repo.",
      steps: [
        { title: "Initialize Git", text: "Turn the folder into a Git repository and inspect the status.", code: "git init\ngit status" },
        { title: "Create the first commit", text: "Add the safe practice files and create a baseline commit.", code: "git add .\ngit commit -m \"chore: start practice project\"" },
        { title: "Create a branch", text: "Make an isolated place for your experiment.", code: "git switch -c practice/change-readme" },
        { title: "Make one edit", text: "Change a README or another harmless file, then inspect exactly what changed.", code: "git diff" },
        { title: "Commit the change", text: "If the diff is what you intended, commit it with a message that describes the outcome." },
      ],
      success: "You can point to the baseline commit, the branch, and the exact diff created by your experiment.",
    },
    takeaway: "Git makes AI changes inspectable and reversible, which is what makes faster experimentation safe.",
  },
  "07": {
    summary: "Connecting AI to real data is mostly an access and context problem: the application needs a safe connection, the model needs to understand the schema, and permissions must remain narrower than the model’s curiosity.",
    outcomes: [
      "Understand the basic path from application to database.",
      "Keep connection details in configuration rather than source code.",
      "Prefer least-privilege and read-only access while learning.",
      "Provide schema context before asking useful questions about data.",
    ],
    sections: [
      {
        title: "The AI does not magically see your database",
        paragraphs: [
          "A program needs a driver or API, a server location, authentication, and permission to reach data. The model only sees what the surrounding application or tool is allowed to retrieve and pass into context.",
        ],
      },
      {
        title: "Permissions stay in the source system",
        paragraphs: [
          "AI should not become a shortcut around database security. Use a dedicated account or approved identity with the minimum permissions needed. Start read-only wherever possible and use sample data while learning.",
        ],
      },
      {
        title: "Schema is part of the context",
        paragraphs: [
          "Table names alone rarely explain a business. Good data context includes columns, relationships, units, definitions, and examples of what a row represents. The model can reason much better when it knows the shape and meaning of the data.",
        ],
      },
    ],
    tryIt: {
      title: "Connect a safe local dataset",
      intro: "Use a local SQLite database or another disposable sample source so there is zero production risk.",
      steps: [
        { title: "Choose sample data", text: "Create or download a tiny dataset with a few columns you understand." },
        { title: "Create a local database", text: "Load the sample rows into a local SQLite file or another isolated development database." },
        { title: "Keep configuration separate", text: "Store the connection path or connection string outside the main code when appropriate; never embed real passwords in committed files." },
        { title: "Inspect the schema", text: "Ask your code or database tool to list tables and columns before asking analytical questions." },
        { title: "Run one read-only query", text: "Retrieve a small sample and confirm the values match what you expect." },
      ],
      success: "Your application can read sample data, and you can explain what identity, permission, and schema information made that possible.",
    },
    takeaway: "Connecting data is not about giving AI unlimited access; it is about creating a narrow, understandable path to the right information.",
  },
  "08": {
    summary: "Once data is connected, the useful skill is translating a business question into the right data operation, checking the result, and explaining what it means — not merely generating SQL.",
    outcomes: [
      "Turn a business question into smaller data questions.",
      "Give AI enough schema and definition context to generate useful analysis.",
      "Validate queries and outputs before trusting the explanation.",
      "Ask for interpretation in business language after the numbers are checked.",
    ],
    sections: [
      {
        title: "Start with the business question",
        paragraphs: [
          "“Write SQL” is not the goal. Start with what you are trying to decide or understand. Then identify which measures, dimensions, time ranges, and filters could answer it.",
        ],
      },
      {
        title: "Let the model reason over the schema",
        paragraphs: [
          "Provide table definitions and important business meanings. Ask the model to explain which tables it plans to use and why before it writes a query. This creates a review point before execution.",
        ],
      },
      {
        title: "Validate before interpreting",
        paragraphs: [
          "Check row counts, date ranges, units, joins, null behavior, and a few known examples. A perfectly written explanation of a wrong query is still wrong.",
          "Once the numbers are credible, ask the model to summarize patterns, compare periods, identify anomalies, and explain uncertainty in language the intended audience can use.",
        ],
      },
    ],
    tryIt: {
      title: "Answer one question end to end",
      intro: "Use the sample database from Module 07.",
      steps: [
        { title: "Ask a real question", text: "Write a question such as “Which category changed the most month over month?” rather than starting with SQL syntax." },
        { title: "Ask for the data plan", text: "Have the AI identify the columns, filters, aggregation, and assumptions it would use." },
        { title: "Generate the query", text: "Only after the plan looks right, ask it to write the read-only query." },
        { title: "Check the result", text: "Inspect sample rows and totals. Ask the AI what validation checks would catch a bad join or wrong date filter." },
        { title: "Explain the answer", text: "Ask for a short explanation of what changed, why it matters, and what cannot be concluded from the data." },
      ],
      success: "You can trace the final explanation all the way back to a reviewed question, query, and result set.",
    },
    takeaway: "Talking to data is a chain of reasoning and validation, not a shortcut around understanding the data.",
  },
  "09": {
    summary: "APIs are how software talks to software. Authentication and authorization decide who is talking and what they are allowed to do. Tokens are the temporary evidence that carries those decisions between systems.",
    outcomes: [
      "Explain request, response, endpoint, method, headers, and body.",
      "Know the difference between an API key and an OAuth user grant.",
      "Understand access tokens, refresh tokens, scopes, JWTs, and PKCE at a practical level.",
      "Recognize why credentials should not be copied into prompts or source code.",
    ],
    sections: [
      {
        title: "An API is a contract",
        paragraphs: [
          "One application sends a request to an endpoint. The request has a method such as GET or POST, headers that carry metadata, and sometimes a body. The server returns a status code and response body.",
          "The important idea is predictability: both sides agree on what the request means and what shape the response will have.",
        ],
      },
      {
        title: "Authentication versus authorization",
        paragraphs: [
          "Authentication answers “who are you?” Authorization answers “what are you allowed to do?” A system can know exactly who you are and still deny an action because your account lacks permission.",
        ],
      },
      {
        title: "Keys and OAuth solve different problems",
        paragraphs: [
          "An API key often identifies an application or service account. OAuth is designed for delegated access: a user signs in to the real provider, sees requested scopes, consents, and the application receives a limited token instead of the user’s password.",
          "An access token is usually short-lived. A refresh token can be exchanged for a new access token. Scopes describe the permissions being requested.",
        ],
      },
      {
        title: "JWT and PKCE",
        paragraphs: [
          "JWT is a compact signed token format that can carry claims such as issuer, audience, subject, and expiration. A JWT is not automatically encrypted; its payload should not be treated as a secret container.",
          "PKCE protects OAuth authorization-code flows by proving that the same client that began the login is the one exchanging the returned code. It is especially important for public clients that cannot safely hold a permanent client secret.",
        ],
      },
    ],
    tryIt: {
      title: "Read an API exchange like a conversation",
      intro: "Use a public, no-auth API for the first request so you can focus on the mechanics rather than credentials.",
      steps: [
        { title: "Make a GET request", text: "Use your browser, curl, or a small script to call a harmless public JSON endpoint." },
        { title: "Identify the pieces", text: "Point out the URL, HTTP method, request headers, status code, and response body." },
        { title: "Change one input", text: "Modify a query parameter or path value and observe how the response changes." },
        { title: "Trace an OAuth diagram", text: "Draw the sequence: app → authorization server → user login/consent → authorization code → token endpoint → access token → resource server." },
        { title: "Inspect a sample JWT", text: "Use a non-sensitive example JWT and decode its header and payload locally. Identify issuer, audience, and expiration without treating decoding as signature verification." },
      ],
      success: "You can narrate an API request and an OAuth login as a sequence of messages between systems instead of a collection of mysterious tokens.",
    },
    takeaway: "Tokens are evidence of identity and permission; they are not magic passwords that should be scattered through code and prompts.",
  },
  "10": {
    summary: "MCP gives an AI application a standard way to discover and call tools. The power comes from combining model reasoning with narrowly defined, authenticated capabilities instead of giving the model unrestricted system access.",
    outcomes: [
      "Explain the role of an MCP client and MCP server.",
      "Understand why tool schemas matter.",
      "Separate model reasoning from the permissions enforced by connected systems.",
      "Design a narrow business-level tool instead of exposing raw infrastructure operations.",
    ],
    sections: [
      {
        title: "The model gets a menu of capabilities",
        paragraphs: [
          "An MCP server advertises tools and other resources using a standard protocol. The AI client can inspect the available tool names, descriptions, and input schemas, decide when a tool is useful, then call it with structured arguments.",
        ],
      },
      {
        title: "Good tools speak the language of the work",
        paragraphs: [
          "A tool named publish_course_module is safer and easier to reason about than execute_arbitrary_http_request. Business-level tools let the server enforce the rules for one operation while keeping credentials and implementation details hidden.",
        ],
      },
      {
        title: "MCP does not replace security",
        paragraphs: [
          "Authentication still identifies the user or client. Authorization still decides which tool or underlying data that identity may use. The connected application should continue enforcing its own permissions. The model never becomes the final security boundary.",
        ],
      },
      {
        title: "Approvals belong around consequential actions",
        paragraphs: [
          "Read operations can often run quietly. Writes, deletes, purchases, publishes, and other consequential actions should have clear descriptions and appropriate confirmation. A well-designed tool makes the proposed effect understandable before it happens.",
        ],
      },
    ],
    tryIt: {
      title: "Design one MCP tool on paper",
      intro: "You do not need to write a server yet. Start by designing a capability that would actually help you.",
      steps: [
        { title: "Choose one outcome", text: "Pick a narrow operation such as get_project_status, create_support_ticket, or publish_course_module." },
        { title: "Define the inputs", text: "List only the structured values the tool needs. Avoid a generic “command” field that lets the model do anything." },
        { title: "Define the result", text: "Describe the structured information the tool should return when it succeeds." },
        { title: "Define permissions", text: "Write which users should be allowed to call it and which underlying system permissions still apply." },
        { title: "Define approval behavior", text: "Decide whether the operation is read-only, low-risk write, or a consequential action that should ask first." },
      ],
      success: "You have a tool contract that is narrow enough to explain, secure, and test before any MCP code exists.",
    },
    takeaway: "MCP is most powerful when it exposes governed capabilities, not raw access.",
  },
  "11": {
    summary: "Bots, assistants, and agents are different levels of autonomy. Use the simplest level that can solve the problem reliably, then add tools and loops only when the work actually needs them.",
    outcomes: [
      "Distinguish a chatbot, tool-using assistant, workflow, and goal-directed agent.",
      "Recognize the plan → act → observe loop.",
      "Define stop conditions and approval boundaries.",
      "Avoid adding autonomous complexity where a deterministic workflow is better.",
    ],
    sections: [
      {
        title: "Start with the simplest shape",
        paragraphs: [
          "If the task is answering questions from provided context, a chatbot may be enough. If it needs to retrieve data or perform an operation, add a tool. If the steps are always known, a workflow is often more reliable than an open-ended agent.",
        ],
      },
      {
        title: "An agent has a loop",
        paragraphs: [
          "A goal-directed agent can decide what to do next based on the current state. A common mental model is goal → plan → action → observation → updated plan. The loop continues until the goal is satisfied, a limit is reached, or a human decision is required.",
        ],
      },
      {
        title: "Autonomy needs boundaries",
        paragraphs: [
          "Define which tools the agent may use, how many steps it may take, what data it can access, what costs it may incur, and which actions need approval. Logs and state should make it possible to reconstruct what happened later.",
        ],
      },
      {
        title: "Deterministic where possible, agentic where useful",
        paragraphs: [
          "Use normal code for rules that should behave exactly the same every time. Use model reasoning where interpretation or planning is genuinely useful. Strong systems often combine both instead of turning every step into an AI decision.",
        ],
      },
    ],
    tryIt: {
      title: "Design an agent without building one",
      intro: "Choose a small goal with an obvious human fallback.",
      steps: [
        { title: "Write the goal", text: "Describe the outcome, not the implementation. Example: triage a new support request and prepare a draft response." },
        { title: "List allowed tools", text: "Write the exact reads and writes the agent would need. Remove anything unrelated to the goal." },
        { title: "Define the loop", text: "Describe what the agent observes, what decision it makes, and what action can follow." },
        { title: "Add stop conditions", text: "Set step limits, uncertainty thresholds, and conditions that require a human." },
        { title: "Choose the human approval point", text: "Decide which action, if any, should never happen without a person confirming it." },
      ],
      success: "You can explain why the design needs an agent rather than a simple prompt or fixed workflow.",
    },
    takeaway: "Autonomy is a design choice, not the default definition of a good AI system.",
  },
  "12": {
    summary: "A web app is where the pieces come together: interface, server logic, data, authentication, version control, deployment, and AI-assisted iteration. The goal is to ship something another person can actually open and use.",
    outcomes: [
      "Understand the basic client → server → data path in a web app.",
      "Create a small Next.js project and run it locally.",
      "Keep configuration and secrets separate from source code.",
      "Use Git and a cloud deployment to move from local project to shareable application.",
    ],
    sections: [
      {
        title: "A page is only one layer",
        paragraphs: [
          "The browser renders the interface and sends requests. Server-side code handles trusted logic, calls databases or external APIs, and returns data. Authentication identifies the user, while authorization decides which operations that user can perform.",
        ],
      },
      {
        title: "Build the smallest complete slice",
        paragraphs: [
          "Instead of designing every feature, choose one path that works end to end: a user opens a page, enters or selects something, the server handles it, data is stored or retrieved, and the result appears back in the interface.",
          "Once the vertical slice works, adding features becomes iteration rather than speculation.",
        ],
      },
      {
        title: "Local first, then cloud",
        paragraphs: [
          "Run the app locally, commit it to Git, push it to GitHub, and connect the repository to a hosting platform such as Vercel. Cloud environment variables replace local secrets; they should never be committed to the repository.",
        ],
      },
      {
        title: "AI should leave evidence",
        paragraphs: [
          "Ask the AI to make focused changes, run checks, and explain what changed. Use diffs and commits to preserve the trail. Fast building is much safer when every change is reviewable and reversible.",
        ],
      },
    ],
    tryIt: {
      title: "Ship a tiny Next.js app",
      intro: "The app can be intentionally simple. The milestone is completing the full path from a local folder to a URL someone else can open.",
      steps: [
        { title: "Create the app", text: "Use the official create-next-app starter in a new practice folder.", code: "npx create-next-app@latest coffee-shop-web" },
        { title: "Run it locally", text: "Start the development server and open the local URL shown in the terminal.", code: "cd coffee-shop-web\nnpm run dev" },
        { title: "Make one visible change", text: "Replace the starter content with a title, a short description, and one simple interactive element." },
        { title: "Commit and push", text: "Initialize or use Git, commit the working state, create a GitHub repository, and push the project." },
        { title: "Deploy", text: "Import the repository into Vercel or another host and wait for a public deployment URL." },
        { title: "Test the cloud version", text: "Open the deployed URL in a private/incognito window or another device and verify the same core flow works outside your computer." },
      ],
      success: "You have a public URL backed by a Git repository and can explain the path from browser to source code to deployment.",
    },
    takeaway: "Shipping the smallest complete application teaches more than endlessly expanding a local prototype.",
  },
  "13": {
    summary: "The course is a starting system, not a finish line. Choose a real problem, keep the feedback loop alive, and let each project pull the next technical concept into your path when you actually need it.",
    outcomes: [
      "Choose a project small enough to finish but meaningful enough to care about.",
      "Turn a large idea into a sequence of learning-sized milestones.",
      "Maintain a weekly build-and-review loop.",
      "Use completed projects as evidence of capability instead of measuring progress by courses consumed.",
    ],
    sections: [
      {
        title: "Pick a problem you already understand",
        paragraphs: [
          "The best next project is usually not the most impressive idea. Choose a frustrating task, repeated question, manual handoff, or small decision process you already know well. Domain understanding gives you a way to judge whether the AI-built result is actually useful.",
        ],
      },
      {
        title: "Shrink the first milestone",
        paragraphs: [
          "Do not start with the final platform. Build the smallest version that proves one important behavior. Replace integrations with sample data when necessary. Keep the path short enough that you can reach a working result and learn from it.",
        ],
      },
      {
        title: "Let projects pull the curriculum",
        paragraphs: [
          "When your project reaches a real obstacle — authentication, a database, deployment, testing, a new API — that becomes the next lesson. Learn enough to solve the problem, document what you learned, and continue building.",
        ],
      },
      {
        title: "Review the loop weekly",
        paragraphs: [
          "Once a week, look at what you built, where you needed help, which patterns repeated, and what now feels easy. Update memories and skills, simplify the learning plan, and choose the next small challenge.",
        ],
      },
    ],
    tryIt: {
      title: "Write your next 30-day build plan",
      intro: "Finish the course by choosing something concrete enough to begin this week.",
      steps: [
        { title: "Choose one real problem", text: "Write the problem in one sentence and identify who experiences it." },
        { title: "Describe the smallest useful version", text: "Remove features until the first version proves only the core value." },
        { title: "List four milestones", text: "Create one small milestone for each week. Every milestone should end with something you can run, inspect, or show." },
        { title: "Mark the unknowns", text: "Circle the parts you do not yet understand. Those become just-in-time lessons rather than reasons to delay starting." },
        { title: "Schedule the review loop", text: "At the end of each week, ask the AI what you learned, what repeated, what should be saved, and what the next challenge should be." },
      ],
      success: "You leave with a project you can start now and a learning plan driven by building rather than collecting more course material.",
    },
    takeaway: "The durable skill is not knowing every AI tool — it is knowing how to learn, build, verify, and improve with AI beside you.",
  },
};
