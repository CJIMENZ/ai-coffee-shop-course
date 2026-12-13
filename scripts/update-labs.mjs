import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { courseModules, lessonHelpUrl, practicePrompt, projectStartUrl } from "../lib/course-manifest.ts";

export function renderLabs() {
  const contents = courseModules.map(({ number, title }) => `- [${number} · ${title}](#module-${number})`);
  const sections = courseModules.map(({ number, title, id, practice }) => {
    const resource = practice.resource;
    const source = resource && !resource.download
      ? `[${resource.label}](${resource.url})`
      : "[Open the course companion](public/ai-coffee-shop-course-companion.md)";
    const links = [`[Watch ${title}](https://www.aicoffeeshop.dev/learn#${id})`, source];
    if (practice.relatedResource) {
      links.push(`[${practice.relatedResource.label}](${practice.relatedResource.url})`);
    }

    return [
      `## Module ${number}`,
      `### ${practice.title}`,
      links.join(" · "),
      practice.setup,
      `**Copy this prompt**\n\n\`\`\`text\n${practicePrompt(practice)}\n\`\`\``,
      `**What to look for** · ${practice.expected}`,
      `**Try a variation** · ${practice.variation}`,
      `[Get help applying this lesson](${lessonHelpUrl(number)})`,
    ].join("\n\n");
  });

  return [
    "# AI Coffee Shop practice exercises",
    `Pick the exercise that matches your video. Each one has a prompt, a result you can check and a variation to try. [Explore more projects](${projectStartUrl})`,
    contents.join("\n"),
    ...sections,
  ].join("\n\n") + "\n";
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL("../labs.md", import.meta.url), renderLabs());
}
