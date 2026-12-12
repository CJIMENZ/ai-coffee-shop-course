# AI Coffee Shop

A practical course by [Christian Jimenez-Escorcia](https://github.com/CJIMENZ) for people learning to build with AI. The 14 modules start with prompts and context, then work through Git, APIs and authentication, MCP, agents, and shipping a web app.

Each module includes a video, written material and a hands-on exercise. Expand **Try it next** below any video for a prompt you can copy, an expected result and a variation. You can also [read all 14 practice exercises](labs.md) here on GitHub.

This standalone edition embeds the original public YouTube lessons. The [live course](https://www.aicoffeeshop.dev/learn) uses the newer films for the same 14 modules. The watch links in the exercise guide go to the live edition.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can run the app without an account, API key, or database. Embedded videos use YouTube.

## Verify and build

```sh
npm test
npm run typecheck
npm run build
```

The build writes a static site to `out/`. Serve that directory with any static host. The Next.js app and quiz live in `app/`, the course outline and lesson content live in `lib/`, and learner downloads and images live in `public/`.

After editing a practice exercise in `lib/course-manifest.ts`, regenerate `labs.md` with `node --experimental-strip-types scripts/update-labs.mjs`.
