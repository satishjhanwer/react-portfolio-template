import { describe, expect, it } from "vitest";
import { siteConfig } from "../site.config";
import en from "./locales/en";
import { workplace } from "./workplace";

describe("workplace", () => {
  it("names a past employer with its dates, and the current one without", () => {
    for (const { id, org, active } of siteConfig.experienceNodes) {
      const { year } = en.experienceNodes[id as keyof typeof en.experienceNodes];
      expect(workplace(en, id)).toBe(active ? org : `${org} · ${year}`);
    }
  });

  it("also accepts a degree, and is empty for personal projects", () => {
    const [{ id, year }] = siteConfig.educationNodes;
    const { school } = en.educationNodes[id as keyof typeof en.educationNodes];
    expect(workplace(en, id)).toBe(`${school} · ${year}`);
    expect(workplace(en)).toBeUndefined();
  });

  it("knows every job or degree a project points to", () => {
    for (const { at } of siteConfig.projects) {
      expect(!at || workplace(en, at)).toBeTruthy();
    }
  });
});
