import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { courseModules, courseParts } from "../lib/course-manifest.ts";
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

test("all modules link to distinct YouTube lessons", () => {
  const videos = new Set();
  for (const { id, videoUrl } of courseModules) {
    assert.match(videoUrl, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/, id);
    videos.add(videoUrl);
  }
  assert.equal(videos.size, courseModules.length);
});

test("all videos have complete practice exercises and runnable GitHub labs link to their repos", () => {
  for (const { id, practice } of courseModules) {
    for (const field of ["title", "setup", "task", "expected", "variation"]) {
      assert.ok(practice[field].trim(), `${id} needs ${field}`);
    }
    if (practice.check) {
      assert.match(practice.resource?.url, /^https:\/\/github\.com\/CJIMENZ\/[\w-]+(?:\/tree\/[a-f0-9]{40}\/examples\/[\w-]+)?$/, id);
    }
    if (practice.resource?.download) {
      assert.ok(existsSync(new URL(`../public${practice.resource.url}`, import.meta.url)), id);
    }
  }
});

test("the GitHub exercise guide matches the course and has stable module anchors", () => {
  const guide = readFileSync(new URL("../labs.md", import.meta.url), "utf8");
  assert.equal(guide, renderLabs());
  for (const { number } of courseModules) {
    assert.ok(guide.includes(`\n## Module ${number}\n`));
    assert.ok(guide.includes(`https://www.aicoffeeshop.dev/learn#module-${number})`));
    assert.ok(guide.includes(`work-with-me/?from=m${number})`));
  }
});
