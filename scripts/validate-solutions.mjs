import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { cppBank } from "../src/cpp-bank.js";
import { runCppProblem } from "./cpp-runner.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const source = await readFile(path.join(projectRoot, "src", "app.js"), "utf8");
const match = source.match(/const problems = (\[[\s\S]*?\]);\n\nfor \(const problem/);

if (!match) {
  throw new Error("Cannot find problems array in src/app.js");
}

const problems = vm.runInNewContext(`(${match[1]})`, {});

let failures = 0;

for (const problem of problems) {
  const cpp = cppBank[problem.id];
  if (!cpp) {
    failures += 1;
    console.error(`Missing C++ metadata for ${problem.id}`);
    continue;
  }

  const result = await runCppProblem({
    code: cpp.solutionCode,
    problem: {
      ...problem,
      ...cpp,
      comparator: problem.comparator || "sameValue"
    }
  });

  if (result.status !== "done" || result.passed !== result.total) {
    failures += 1;
    console.error(`${problem.id} failed C++ validation`);
    console.error(JSON.stringify(result, null, 2));
  }
}

if (failures > 0) {
  throw new Error(`${failures} C++ validation failure(s)`);
}

console.log(`Validated ${problems.length} C++ reference solutions.`);
