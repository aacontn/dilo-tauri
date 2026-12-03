import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = join(import.meta.dir, "../..");

const read = (name: string) =>
  readFileSync(join(repoRoot, name), "utf8").trimEnd();

describe("instrucciones para asistentes", () => {
  // AGENTS.md es la única fuente; CLAUDE.md contiene solo `@AGENTS.md`.
  // Este test falla si CLAUDE.md vuelve a llevar contenido o si AGENTS.md
  // queda vacío o como puntero.
  test("CLAUDE.md apunta a AGENTS.md", () => {
    expect(read("CLAUDE.md")).toBe("@AGENTS.md");
  });

  test("AGENTS.md tiene el contenido", () => {
    const content = read("AGENTS.md");
    expect(content.split("\n").length).toBeGreaterThan(10);
    expect(content).not.toMatch(/^(Read )?@/);
  });
});
