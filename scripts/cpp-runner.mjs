import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

function normalizeType(type) {
  return type.replace(/\bconst\b/g, "").replace(/[&*]\s*$/g, (match) => match.trim()).trim();
}

function stripRef(type) {
  return type.replace(/\bconst\b/g, "").replace(/&/g, "").trim();
}

function vectorInner(type) {
  const clean = stripRef(type);
  if (!clean.startsWith("vector<") || !clean.endsWith(">")) return null;
  return clean.slice(7, -1);
}

function escapeCppString(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t");
}

function escapeCppChar(value) {
  const ch = String(value)[0] ?? "\0";
  if (ch === "\\") return "'\\\\'";
  if (ch === "'") return "'\\''";
  if (ch === "\n") return "'\\n'";
  return `'${ch}'`;
}

function cppLiteral(value, type) {
  const clean = stripRef(type);
  if (clean === "int") return String(value);
  if (clean === "bool") return value ? "true" : "false";
  if (clean === "string") return `"${escapeCppString(value)}"`;
  if (clean === "char") return escapeCppChar(value);

  const inner = vectorInner(clean);
  if (inner) {
    const items = Array.isArray(value) ? value.map((item) => cppLiteral(item, inner)).join(", ") : "";
    return `${clean}{${items}}`;
  }

  throw new Error(`Unsupported C++ literal type: ${type}`);
}

function treeLiteral(values) {
  const items = values.map((value) => (value == null ? "nullopt" : String(value))).join(", ");
  return `buildTree(vector<optional<int>>{${items}})`;
}

function listLiteral(values) {
  return `buildList(${cppLiteral(values, "vector<int>")})`;
}

function paramLiteral(value, param) {
  const clean = stripRef(param.type);
  if (clean === "ListNode*") return listLiteral(value);
  if (clean === "TreeNode*") return treeLiteral(value);
  return cppLiteral(value, param.type);
}

function commonCpp() {
  return `#include <algorithm>
#include <cctype>
#include <climits>
#include <deque>
#include <exception>
#include <iostream>
#include <optional>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode* next) : val(x), next(next) {}
};

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode* left, TreeNode* right) : val(x), left(left), right(right) {}
};

ListNode* buildList(const vector<int>& values) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int value : values) {
        tail->next = new ListNode(value);
        tail = tail->next;
    }
    return dummy.next;
}

vector<int> listToVector(ListNode* head) {
    vector<int> values;
    unordered_set<ListNode*> seen;
    while (head) {
        if (seen.count(head)) throw runtime_error("linked list cycle detected");
        seen.insert(head);
        values.push_back(head->val);
        head = head->next;
    }
    return values;
}

TreeNode* buildTree(const vector<optional<int>>& values) {
    if (values.empty() || !values[0].has_value()) return nullptr;
    vector<TreeNode*> nodes(values.size(), nullptr);
    for (int i = 0; i < (int)values.size(); ++i) {
        if (values[i].has_value()) nodes[i] = new TreeNode(values[i].value());
    }
    int child = 1;
    for (int i = 0; i < (int)values.size() && child < (int)values.size(); ++i) {
        if (!nodes[i]) continue;
        if (child < (int)values.size()) nodes[i]->left = nodes[child++];
        if (child < (int)values.size()) nodes[i]->right = nodes[child++];
    }
    return nodes[0];
}

string escapeJson(const string& value) {
    string out;
    for (char c : value) {
        if (c == '"' || c == '\\\\') {
            out += '\\\\';
            out += c;
        } else if (c == '\\n') out += "\\\\n";
        else if (c == '\\r') out += "\\\\r";
        else if (c == '\\t') out += "\\\\t";
        else out += c;
    }
    return out;
}

string toJson(int value) { return to_string(value); }
string toJson(long long value) { return to_string(value); }
string toJson(bool value) { return value ? "true" : "false"; }
string toJson(const string& value) { return string("\\"") + escapeJson(value) + "\\""; }
string toJson(const char* value) { return toJson(string(value)); }

template <typename T>
string toJson(const vector<T>& values) {
    string out = "[";
    for (int i = 0; i < (int)values.size(); ++i) {
        if (i) out += ",";
        out += toJson(values[i]);
    }
    out += "]";
    return out;
}

string toJson(ListNode* head) {
    return toJson(listToVector(head));
}
`;
}

function buildCase(problem, test, index) {
  const lines = ["{"];
  lines.push("    Solution sol;");
  problem.params.forEach((param, paramIndex) => {
    lines.push(`    auto arg${paramIndex} = ${paramLiteral(test.args[paramIndex], param)};`);
  });
  const args = problem.params.map((_, paramIndex) => `arg${paramIndex}`).join(", ");
  if (problem.returnType === "void") {
    lines.push(`    sol.${problem.fnName}(${args});`);
    lines.push(`    cout << toJson(arg${problem.outputArg ?? 0}) << "\\n";`);
  } else {
    lines.push(`    auto actual = sol.${problem.fnName}(${args});`);
    lines.push('    cout << toJson(actual) << "\\n";');
  }
  lines.push("}");
  return lines.map((line) => `    ${line}`).join("\n");
}

export function buildCppHarness({ code, problem }) {
  const cases = problem.tests.map((test, index) => buildCase(problem, test, index)).join("\n");
  return `${commonCpp()}

${code}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    try {
${cases}
    } catch (const exception& error) {
        cerr << error.what() << "\\n";
        return 2;
    }
    return 0;
}
`;
}

function sortPrimitiveArray(arr) {
  return [...arr].sort((a, b) => {
    if (a === b) return 0;
    return a > b ? 1 : -1;
  });
}

function stable(value) {
  return JSON.stringify(value);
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

export async function runCppProblem({ code, problem }) {
  const started = Date.now();
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "leetcode-cpp-"));
  const sourcePath = path.join(tempDir, "main.cpp");
  const binaryPath = path.join(tempDir, "main");

  try {
    await writeFile(sourcePath, buildCppHarness({ code, problem }), "utf8");
    try {
      await execFileAsync("g++", ["-std=c++17", "-O2", sourcePath, "-o", binaryPath], {
        timeout: 8000,
        maxBuffer: 1024 * 1024
      });
    } catch (error) {
      return {
        status: "error",
        elapsed: Date.now() - started,
        message: error.stderr || error.stdout || error.message || "C++ 编译失败"
      };
    }

    let stdout = "";
    try {
      const result = await execFileAsync(binaryPath, [], {
        timeout: 3000,
        maxBuffer: 1024 * 1024
      });
      stdout = result.stdout;
    } catch (error) {
      if (error.killed || error.signal === "SIGTERM") {
        return { status: "timeout", elapsed: Date.now() - started };
      }
      return {
        status: "error",
        elapsed: Date.now() - started,
        message: error.stderr || error.stdout || error.message || "C++ 运行失败"
      };
    }

    const lines = stdout.trim() ? stdout.trim().split(/\r?\n/) : [];
    const results = problem.tests.map((test, index) => {
      let actual = null;
      let error = "";
      try {
        actual = JSON.parse(lines[index] ?? "null");
      } catch (parseError) {
        error = `无法解析输出: ${lines[index] ?? ""}`;
      }
      const pass = !error && compare(actual, test.expected, problem.comparator || "sameValue");
      return {
        args: test.args,
        expected: test.expected,
        actual,
        pass,
        error
      };
    });

    return {
      status: "done",
      elapsed: Date.now() - started,
      total: results.length,
      passed: results.filter((result) => result.pass).length,
      results
    };
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}
