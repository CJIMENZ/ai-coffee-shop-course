# AI Coffee Shop practice exercises

Pick the exercise that matches your video. Each one has a prompt, a result you can check and a variation to try. [Explore more projects](https://cjimenz.github.io/CJIMENZ/start/)

- [00 · The Method](#module-00)
- [01 · What Is AI & How Does It Actually Work](#module-01)
- [02 · Set Up Your Toolkit](#module-02)
- [03 · Talking to Claude](#module-03)
- [04 · Memory: Making Claude Remember](#module-04)
- [05 · Skills: Teaching Claude Your Workflows](#module-05)
- [06 · Git & GitHub](#module-06)
- [07 · Connecting to Your Data](#module-07)
- [08 · Talking to Your Data](#module-08)
- [09 · APIs, Tokens, OAuth & JWT](#module-09)
- [10 · MCP: Giving Claude Hands](#module-10)
- [11 · Building Bots & Agents](#module-11)
- [12 · Build & Ship a Web App](#module-12)
- [13 · Your Path Forward](#module-13)

## Module 00

### Make a plan you can start today

[Watch The Method](https://www.aicoffeeshop.dev/learn#module-00) · [Open the course companion](public/ai-coffee-shop-course-companion.md)

Attach the course companion in a chat. Use voice if you prefer.

**Copy this prompt**

```text
Use the attached course companion to coach me. Ask one question at a time about my work, tools, experience and one task I want to improve. Then give me three actions I can take, beginning with one I can finish in 15 minutes. Give me a short checklist to save and reuse.
```

**What to look for** · A saved three-step checklist tied to your own goal, with a first action you can finish today.

**Try a variation** · After trying the first action, report what happened and ask the AI to revise the next two.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m00)

## Module 01

### See how context changes an answer

[Watch What Is AI & How Does It Actually Work](https://www.aicoffeeshop.dev/learn#module-01) · [Try the offline retrieval recipe](https://github.com/CJIMENZ/retrieval-recipes/tree/206cdc948eb738201c19635d701ed2f25f4daad6)

Open a new chat. The prompt includes a fictional note you can check yourself.

**Copy this prompt**

```text
A workshop note reads: ‘The lanterns go in the blue locker beside the east gate.’ What time does the gate close? Answer using only the note. Quote any supporting words, and say when information is missing. Then tell a new volunteer where to return a lantern and explain which part of the prompt helped you answer.
```

**What to look for** · The closing time is unknown. The return location is the blue locker beside the east gate, supported by the note.

**Try a variation** · Add ‘The east gate closes at 6 p.m.’ and ask the first question again. Check the new quote against the source.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m01)

## Module 02

### Check your Python workbench

[Watch Set Up Your Toolkit](https://www.aicoffeeshop.dev/learn#module-02) · [Try a small Python project next](https://github.com/CJIMENZ/python-recipes/tree/1e582dc13a37299af10d682310303a4b8488b43a)

Use a coding assistant in a new folder with Python and Git installed.

**Copy this prompt**

```text
Help me set up this practice folder for my operating system. Create and activate a Python virtual environment named .venv. Initialize Git and ignore .venv/ and .env. Install python-dotenv in the virtual environment, pin its version in requirements.txt, and create a hello.py that checks a fake setting from .env without printing its value. Show me which Python is running and check what Git is ignoring.
```

**What to look for** · The active Python comes from .venv. Running hello.py confirms the setting loaded, and git check-ignore lists .env and .venv/.

**Try a variation** · Temporarily rename your fake .env and check that the script gives a clear missing-setting message.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m02)

## Module 03

### Turn a vague ask into a checkable result

[Watch Talking to Claude](https://www.aicoffeeshop.dev/learn#module-03) · [Open the course companion](public/ai-coffee-shop-course-companion.md)

In chat, start with ‘Summarize my workshop tasks.’ Then paste the fuller request.

**Copy this prompt**

```text
I need a two-line handoff for a workshop volunteer. My list is: check lights (done), lay out clay (open), test projector (open). List just the open tasks in their original order, one per line. Briefly explain how you checked that every open task is included.
```

**What to look for** · The handoff lists ‘lay out clay’ and ‘test projector’ in that order. Compare it with the first reply to see where the extra context helped.

**Try a variation** · In the same chat, close the projector task and add ‘refill water (open)’. Ask for the updated two-line handoff.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m03)

## Module 04

### Carry a short briefing into a fresh chat

[Watch Memory: Making Claude Remember](https://www.aicoffeeshop.dev/learn#module-04) · [Open the course companion](public/ai-coffee-shop-course-companion.md)

Use two new chats and a local text file. Start with the fictional details in the prompt.

**Copy this prompt**

```text
Draft a three-line project briefing I can save. I write volunteer handoffs, I prefer short checklists, and today’s workshop starts at 3 p.m. Separate durable details from this one event. Show the proposed file for review. Give me one test question to paste in a new chat, once with the file and once without it.
```

**What to look for** · The briefing keeps the role and checklist preference. The fresh chat given the briefing uses those details without assuming a 3 p.m. start.

**Try a variation** · Add one durable preference that changes the result, such as including a named owner for each task. Try the same question again.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m04)

## Module 05

### Retell a story in 18 seconds

[Watch Skills: Teaching Claude Your Workflows](https://www.aicoffeeshop.dev/learn#module-05) · [Open skills-shelf on GitHub](https://github.com/CJIMENZ/skills-shelf)

Use a local clone of skills-shelf with Python 3.8 or later.

**Copy this prompt**

```text
Use a local clone of skills-shelf with Python 3.8 or later. The source is https://github.com/CJIMENZ/skills-shelf.

Read the narrated-storyboard skill and its example request. Retell the beetle story in four panels over 18 seconds. Keep the last four seconds silent. Show each panel’s timing and check that its spoken line fits.

From the project directory, run these checks and report what happened.

python3 tests/check_examples.py
```

**What to look for** · The example checks pass. For your own version, add up the panel times and check the final pause.

**Try a variation** · Repeat with a six-second silent ending. Check whether the spoken lines still fit in the first 12 seconds.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m05)

## Module 06

### Review a Git diff before committing

[Watch Git & GitHub](https://www.aicoffeeshop.dev/learn#module-06) · [Open codezilla-workflow-core on GitHub](https://github.com/CJIMENZ/codezilla-workflow-core)

Use a local clone of codezilla-workflow-core with Git, Node.js 22 or later and npm.

**Copy this prompt**

```text
Use a local clone of codezilla-workflow-core with Git, Node.js 22 or later and npm. The source is https://github.com/CJIMENZ/codezilla-workflow-core.

Create a local practice branch. In tests/unit/workflow-service.test.ts, rename only the first test to make the stale approval case clearer. Show me the git diff and explain why a changed specification needs fresh approval. Leave the change uncommitted and do not push.

From the project directory, run these checks and report what happened.

npm ci
npm run verify
```

**What to look for** · Verification passes. Your diff should show one changed test description and no changes to the assertions.

**Try a variation** · After reviewing the diff, commit the wording change in your practice branch and find it again with git log -1 and git show --stat.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m06)

## Module 07

### Query a local practice database

[Watch Connecting to Your Data](https://www.aicoffeeshop.dev/learn#module-07) · [Open the SQL Explorer recipe](https://github.com/CJIMENZ/streamlit-recipes/tree/148fb32194f096d68dd9ddaeb5ca272db81a24ff)

Use Python 3.10 or later. Clone the repository and check out the revision below.

**Copy this prompt**

```text
Use Python 3.10 or later. Clone the repository and check out the revision below.

git clone https://github.com/CJIMENZ/streamlit-recipes.git
cd streamlit-recipes
git checkout --detach 148fb32194f096d68dd9ddaeb5ca272db81a24ff

Read README.md and AGENTS.md. Run these commands from the repository root, then complete the task and report what happened.

python3 -m reports --report summary --area workshop

Trace the SQLite demo from demo_data.py through reports.py. Show me the area and minutes fields and point out where the area is passed as a parameter. Run the workshop summary and explain the result in one sentence.
```

**What to look for** · The workshop CSV shows 3 tasks and 120 total minutes with no database account or Python packages required.

**Try a variation** · Rerun the summary with an area containing an apostrophe, such as maker's space. Check that it returns no matching rows without an SQL error.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m07)

## Module 08

### Ask a question through a Streamlit app

[Watch Talking to Your Data](https://www.aicoffeeshop.dev/learn#module-08) · [Open the Streamlit SQL Explorer](https://github.com/CJIMENZ/streamlit-recipes/tree/148fb32194f096d68dd9ddaeb5ca272db81a24ff) · [Try offline retrieval with source citations](https://github.com/CJIMENZ/retrieval-recipes/tree/206cdc948eb738201c19635d701ed2f25f4daad6)

Use Python 3.11 or later. Clone the repository and check out the revision below. Follow the README to create and activate a virtual environment for your shell.

**Copy this prompt**

```text
Use Python 3.11 or later. Clone the repository and check out the revision below. Follow the README to create and activate a virtual environment for your shell.

git clone https://github.com/CJIMENZ/streamlit-recipes.git
cd streamlit-recipes
git checkout --detach 148fb32194f096d68dd9ddaeb5ca272db81a24ff

Read README.md and AGENTS.md. Run these commands from the repository root, then complete the task and report what happened.

python3 -m pip install -r requirements.txt
python3 -m streamlit run app.py

Start the app and open the local URL. In the SQLite demo, choose Area summary, enter workshop and run the report. Find the SQL behind the answer and download the result as CSV. Compare the CSV with the table in the browser.
```

**What to look for** · Both views show 3 workshop tasks and 120 total minutes. The query uses a placeholder for the area filter.

**Try a variation** · Switch to task details, cap the output at two rows and verify the exported CSV contains two records.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m08)

## Module 09

### Trace a chat request without an API key

[Watch APIs, Tokens, OAuth & JWT](https://www.aicoffeeshop.dev/learn#module-09) · [Open ollama-local-workflows on GitHub](https://github.com/CJIMENZ/ollama-local-workflows)

Use a local clone of ollama-local-workflows with Python 3.10 or later.

**Copy this prompt**

```text
Use a local clone of ollama-local-workflows with Python 3.10 or later. The source is https://github.com/CJIMENZ/ollama-local-workflows.

Trace a streamed request from local_chat.py through the test server in test_chat.py. Show the two POST paths, the request headers and a JSON body with a fictional prompt. Show where a bearer token would go if a service required one. Use a placeholder and keep the test local.

From the project directory, run these checks and report what happened.

python3 -m unittest -v
```

**What to look for** · Both chat formats pass using a temporary local server. No model download or Ollama installation is needed.

**Try a variation** · Find the test for an interrupted response. Trace what happens to chat history and explain how that differs from a rejected request.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m09)

## Module 10

### Find the limits of an MCP tool

[Watch MCP: Giving Claude Hands](https://www.aicoffeeshop.dev/learn#module-10) · [Open agent-first-nonprofit-starter on GitHub](https://github.com/CJIMENZ/agent-first-nonprofit-starter) · [Try the read-only workshop search MCP tool](https://github.com/CJIMENZ/nextjs-recipes/tree/9958ea58c3ddc568837874c56389247b8866f7d0)

Use a local clone of agent-first-nonprofit-starter with Node.js 24 or later and npm.

**Copy this prompt**

```text
Use a local clone of agent-first-nonprofit-starter with Node.js 24 or later and npm. The source is https://github.com/CJIMENZ/agent-first-nonprofit-starter.

Read the MCP tool definitions and test/integration.test.js. Trace how the assistant could draft a new page for the fictional nonprofit. List the tool and scope it needs, then point to the test that checks whether it can publish. Do not change or publish any pages.

From the project directory, run these checks and report what happened.

npm ci
npm test
```

**What to look for** · The tests pass. You can identify which tool creates a draft and who must approve publication.

**Try a variation** · Trace the read-only client through the same test and identify which step it can perform before it needs more access.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m10)

## Module 11

### Watch a planner revise its decision

[Watch Building Bots & Agents](https://www.aicoffeeshop.dev/learn#module-11) · [Open Agent Workroom](https://github.com/CJIMENZ/agent-workroom/tree/eb7dff30beea2189d247d670fe683a4ebad881e1)

Use Python 3.10 or later. Clone the repository and check out the revision below.

**Copy this prompt**

```text
Use Python 3.10 or later. Clone the repository and check out the revision below.

git clone https://github.com/CJIMENZ/agent-workroom.git
cd agent-workroom
git checkout --detach eb7dff30beea2189d247d670fe683a4ebad881e1

Read README.md and AGENTS.md. Run these commands from the repository root, then complete the task and report what happened.

python3 -B workroom.py
python3 -B -m unittest -v

Run the local venue exercise. Trace round one from planner to checker to recorder, then explain what lets the recorder recommend a different venue in round two. Show me where the run stops and which check makes the recorder hold a recommendation when approval is missing.
```

**What to look for** · The checker rejects the pavilion. The planner switches to the hall in round two and the recorder recommends it. Tests pass without a model or API key.

**Try a variation** · Run python3 -B workroom.py --stuck check. Compare the stop reason and both review decisions with the normal run.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m11)

## Module 12

### Build and preview a Next.js app

[Watch Build & Ship a Web App](https://www.aicoffeeshop.dev/learn#module-12) · [Open the Next.js workshop catalog](https://github.com/CJIMENZ/nextjs-recipes/tree/9958ea58c3ddc568837874c56389247b8866f7d0)

Use Node.js 24 and npm. Clone the repository and check out the revision below.

**Copy this prompt**

```text
Use Node.js 24 and npm. Clone the repository and check out the revision below.

git clone https://github.com/CJIMENZ/nextjs-recipes.git
cd nextjs-recipes
git checkout --detach 9958ea58c3ddc568837874c56389247b8866f7d0

Read README.md and AGENTS.md. Run these commands from the repository root, then complete the task and report what happened.

npm ci
npm run verify
npm start

Build the fictional workshop catalog, open its local production preview and filter for Sunday, Clay and tile. Open the matching workshop and trace which file provides the session data. Explain how someone could verify the same flow after deployment.
```

**What to look for** · Verification passes. The app shows one result, Patterned tiles, and opens its Sunday 3 p.m. session details.

**Try a variation** · Edit one workshop title locally, rebuild, and check that the production preview shows the new title and can search for it.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m12)

## Module 13

### Choose a capstone and run its first check

[Watch Your Path Forward](https://www.aicoffeeshop.dev/learn#module-13) · [Open the course companion](public/ai-coffee-shop-course-companion.md)

Reopen a practice folder from an earlier lesson, or use the course companion to choose one.

**Copy this prompt**

```text
I want to improve one repetitive task. Ask who does it today and what would make the result useful. Help me choose one earlier course exercise as a starting point and define a version I can show in two weeks. Then give me a first step I can run today on fictional inputs, with a check that would prove it works.
```

**What to look for** · A saved plan names one user, one outcome, one runnable first step and its check. Run the check and log what happened.

**Try a variation** · Try a second fictional input that should produce a different result. Use what you observe to choose the next milestone.

[Get help applying this lesson](https://cjimenz.github.io/CJIMENZ/work-with-me/?from=m13)
