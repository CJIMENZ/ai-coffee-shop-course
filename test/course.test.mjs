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
