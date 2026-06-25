import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const source = await readFile(path.join(projectRoot, "src", "app.js"), "utf8");
const match = source.match(/const problems = (\[[\s\S]*?\]);\n\nconst problemMap/);

if (!match) {
  throw new Error("Cannot find problems array in src/app.js");
}

const problems = vm.runInNewContext(`(${match[1]})`, {});

function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function TreeNode(val, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

globalThis.ListNode = ListNode;
globalThis.TreeNode = TreeNode;

function clone(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function arrayToList(values) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const value of values) {
    tail.next = new ListNode(value);
    tail = tail.next;
  }
  return dummy.next;
}

function listToArray(head) {
  const ans = [];
  const seen = new Set();
  while (head) {
    if (seen.has(head)) throw new Error("Linked list cycle detected");
    seen.add(head);
    ans.push(head.val);
    head = head.next;
  }
  return ans;
}

function buildTree(values) {
  if (!values || values.length === 0 || values[0] == null) return null;
  const nodes = values.map((value) => (value == null ? null : new TreeNode(value)));
  let child = 1;
  for (let i = 0; i < nodes.length && child < nodes.length; i += 1) {
    if (!nodes[i]) continue;
    nodes[i].left = nodes[child++] ?? null;
    if (child < nodes.length) nodes[i].right = nodes[child++] ?? null;
  }
  return nodes[0];
}

function stable(value) {
  return JSON.stringify(value);
}

function sortPrimitiveArray(arr) {
  return [...arr].sort((a, b) => {
    if (a === b) return 0;
    return a > b ? 1 : -1;
  });
}

function normalizeMatrixRows(value, sortRows) {
  return value
    .map((row) => (sortRows ? sortPrimitiveArray(row) : row))
    .map((row) => stable(row))
    .sort();
}

function compare(actual, expected, mode) {
  if (mode === "arrayAsSet") {
    return stable(sortPrimitiveArray(actual)) === stable(sortPrimitiveArray(expected));
  }
  if (mode === "matrixSet") {
    return stable(normalizeMatrixRows(actual, false)) === stable(normalizeMatrixRows(expected, false));
  }
  if (mode === "matrixSetSortedRows") {
    return stable(normalizeMatrixRows(actual, true)) === stable(normalizeMatrixRows(expected, true));
  }
  if (mode === "groupAnagrams") {
    const normalize = (groups) =>
      groups
        .map((group) => sortPrimitiveArray(group).join("|"))
        .sort();
    return stable(normalize(actual)) === stable(normalize(expected));
  }
  return stable(actual) === stable(expected);
}

function runHarness(fn, harness, args) {
  if (harness === "linkedList") {
    return listToArray(fn(arrayToList(args[0]), ...args.slice(1)));
  }
  if (harness === "tree") {
    return fn(buildTree(args[0]), ...args.slice(1));
  }
  return fn(...args);
}

let failures = 0;

for (const problem of problems) {
  const factory = new Function(
    `${problem.solutionCode}\n; return typeof ${problem.fnName} === "function" ? ${problem.fnName} : undefined;`
  );
  const fn = factory();
  if (typeof fn !== "function") {
    console.error(`Missing function for ${problem.id}`);
    failures += 1;
    continue;
  }

  for (const [index, test] of problem.tests.entries()) {
    const actual = runHarness(fn, problem.harness || "normal", clone(test.args));
    const ok = compare(actual, clone(test.expected), problem.comparator || "sameValue");
    if (!ok) {
      failures += 1;
      console.error(`${problem.id} case ${index + 1} failed`);
      console.error("expected:", JSON.stringify(test.expected));
      console.error("actual:  ", JSON.stringify(actual));
    }
  }
}

if (failures > 0) {
  throw new Error(`${failures} solution validation failure(s)`);
}

console.log(`Validated ${problems.length} reference solutions.`);
