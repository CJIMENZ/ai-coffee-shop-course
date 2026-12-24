import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { courseModules, courseParts, practicePrompt } from "../lib/course-manifest.ts";
import { courseLessons } from "../lib/course-lessons.ts";
import { renderLabs } from "../scripts/update-labs.mjs";

const richLessons = JSON.parse(readFileSync(new URL("../lib/course-rich-content.json", import.meta.url)));

test("every module has a written lesson and an exercise", () => {
  assert.equal(courseModules.length, 14);
  assert.equal(new Set(courseModules.map(({ id }) => id)).size, 14);

  for (const module of courseModules) {
    assert.ok(courseParts.includes(module.part), module.id);
    assert.ok(courseLessons[module.number]?.tryIt.steps.length, module.id);
    assert.ok(richLessons[module.number]?.some(({ kind }) => kind === "exercise"), module.id);
  }
});

test("local lesson images and downloads ship with the app", () => {
  for (const cards of Object.values(richLessons)) {
    for (const { html } of cards) {
      for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
        assert.ok(existsSync(new URL(`../public${asset}`, import.meta.url)), asset);
      }
    }
  }
  for (const lesson of Object.values(courseLessons)) {
    for (const { image } of lesson.tryIt.steps) {
      if (image?.src.startsWith("/")) {
        assert.ok(existsSync(new URL(`../public${image.src}`, import.meta.url)), image.src);
      }
    }
  }
});

test("every lesson video is a distinct YouTube link", () => {
  const videos = new Set();
  const filmed = courseModules.filter(({ videoUrl }) => videoUrl);
  for (const { id, videoUrl } of filmed) {
    assert.match(videoUrl, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/, id);
    videos.add(videoUrl);
  }
  assert.equal(videos.size, filmed.length);
});

test("all videos have complete practice exercises and runnable GitHub labs link to their repos", () => {
  for (const { id, practice } of courseModules) {
    for (const field of ["title", "setup", "task", "expected", "variation"]) {
      assert.ok(practice[field].trim(), `${id} needs ${field}`);
    }
    if (practice.check) {
      assert.match(practice.resource?.url, /^https:\/\/github\.com\/CJIMENZ\/[\w-]+(?:\/tree\/[a-f0-9]{40})?$/, id);
    }
    if (practice.resource?.download) {
      assert.ok(existsSync(new URL(`../public${practice.resource.url}`, import.meta.url)), id);
    }
  }
});

test("the GitHub exercise guide matches the course and has stable module anchors", () => {
  const guide = readFileSync(new URL("../labs.md", import.meta.url), "utf8");
  assert.equal(guide, renderLabs());
  for (const { number, title, videoUrl } of courseModules) {
    assert.ok(guide.includes(`\n## Module ${number}\n`));
    assert.equal(guide.includes(`[Watch ${title}]`), Boolean(videoUrl));
    assert.ok(guide.includes(`work-with-me/?from=m${number})`));
  }
});

test("starter kits are pinned in all matching labs and runnable prompts check out the pin", () => {
  const expected = {
    "01": ["retrieval-recipes"],
    "02": ["python-recipes"],
    "07": ["streamlit-recipes"],
    "08": ["streamlit-recipes", "retrieval-recipes"],
    "10": ["nextjs-recipes"],
    "11": ["agent-workroom"],
    "12": ["nextjs-recipes"],
  };
  const starterKits = new Set(Object.values(expected).flat());
  const pins = new Map();
  const guide = renderLabs();

  for (const { id, number, practice } of courseModules) {
    const matchingKits = expected[number] ?? [];
    const section = guide.split(`\n## Module ${number}\n`)[1].split("\n## Module ")[0];
    const foundKits = [];
    for (const resource of [practice.resource, practice.relatedResource]) {
      if (!resource) continue;
      const kit = /^https:\/\/github\.com\/CJIMENZ\/([\w-]+)/.exec(resource.url)?.[1];
      if (!starterKits.has(kit)) continue;

      const source = `https://github.com/CJIMENZ/${kit}`;
      const pin = resource.url.slice(`${source}/tree/`.length);
      assert.match(pin, /^[0-9a-f]{40}$/, id);
      assert.equal(resource.url, `${source}/tree/${pin}`, id);
      assert.ok(section.includes(`(${resource.url})`), id);
      assert.equal(pin, pins.get(kit) ?? pin, id);
      pins.set(kit, pin);
      foundKits.push(kit);

      if (resource === practice.resource && practice.check) {
        const checkout = `git clone ${source}.git\ncd ${kit}\ngit checkout --detach ${pin}`;
        assert.ok(practicePrompt(practice).includes(checkout), id);
        assert.ok(section.includes(checkout), id);
      }
    }
    assert.deepEqual(foundKits, matchingKits, id);
  }
});
