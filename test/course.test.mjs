import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { courseModules, courseParts } from "../lib/course-manifest.ts";
import { courseLessons } from "../lib/course-lessons.ts";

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

test("code labs pair each exercise with its public repository and local check", () => {
  const labs = courseModules.filter(({ lab }) => lab);
  assert.deepEqual(labs.map(({ number, lab }) => [number, lab.repository, lab.check]), [
    ["05", "skills-shelf", "python3 tests/check_examples.py"],
    ["06", "codezilla-workflow-core", "npm ci\nnpm run verify"],
    ["09", "ollama-local-workflows", "python3 -m unittest -v"],
    ["10", "agent-first-nonprofit-starter", "npm ci\nnpm test"],
  ]);
  for (const { id, lab } of labs) {
    for (const field of ["title", "runtime", "task", "expected"]) {
      assert.ok(lab[field].trim(), `${id} needs ${field}`);
    }
  }
});
