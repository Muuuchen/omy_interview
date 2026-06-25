const STORAGE_PREFIX = "leetcode-interview-lab";

const chapters = [
  {
    id: "array",
    title: "数组、二分与滑窗",
    short: "边界、区间、窗口",
    goal: "先把数组类题的边界处理练稳：二分的闭区间/开区间、双指针的移动条件、滑动窗口的收缩时机。",
    signal: "面试里看到有序、连续子数组、最短/最长区间、原地修改，优先从这一章找模型。",
    teaching: {
      model: "数组题不是靠枚举硬推，而是先确认“顺序是否有用”。有序数组优先二分或双指针；连续区间优先滑窗；原地修改优先读写指针。",
      steps: [
        "先写出暴力解的枚举对象，明确重复计算在哪里。",
        "判断数据是否单调：值单调、下标单调、答案单调分别对应二分、双指针、二分答案。",
        "窗口题只维护一个合法区间，右指针扩张，左指针在条件破坏或满足时收缩。",
        "所有边界用最小样例验证：空数组、单元素、目标不存在、重复元素。"
      ],
      template: `// 左闭右闭二分
function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      mistakes: [
        "while 条件和 right 初值必须配套，left <= right 对应 right = nums.length - 1。",
        "滑窗收缩时不要提前丢失窗口内的统计量。",
        "双指针移动必须能证明不会错过最优解。"
      ]
    },
    problems: ["binary-search", "min-subarray-len", "container-water", "three-sum"]
  },
  {
    id: "hash",
    title: "哈希表与计数",
    short: "映射、去重、频次",
    goal: "把 O(n^2) 的查找改成 O(1) 均摊查询，熟悉 Map、Set、频次数组和排序归一化。",
    signal: "看到“是否存在”“出现次数”“分组”“两个数配对”，先考虑哈希。",
    teaching: {
      model: "哈希表的核心是把“未来要找的东西”变成 key。面试时要说清楚 key 是什么、value 存什么，以及重复元素如何处理。",
      steps: [
        "先定义查询：我要快速知道某个值、差值、频次还是归一化签名是否出现过。",
        "再定义遍历方向：一次遍历边查边放，或两次遍历先建表再判断。",
        "如果 key 是数组/字符串组合，要排序或编码成稳定字符串。",
        "最后检查重复值、负数、空字符串等 key 的覆盖情况。"
      ],
      template: `const seen = new Map();
for (let i = 0; i < nums.length; i += 1) {
  const need = target - nums[i];
  if (seen.has(need)) return [seen.get(need), i];
  seen.set(nums[i], i);
}`,
      mistakes: [
        "两数之和必须先查再放，避免同一个元素被用两次。",
        "分组题的 key 要稳定，不能依赖对象引用。",
        "频次数组只适合字符集或数值范围明确的题。"
      ]
    },
    problems: ["two-sum", "group-anagrams"]
  },
  {
    id: "string",
    title: "字符串与字符窗口",
    short: "扫描、分割、匹配",
    goal: "掌握字符串扫描、字符频次窗口、空格处理和原地反转思想。",
    signal: "看到子串、无重复、回文、单词反转、括号字符流，先明确字符级还是单词级。",
    teaching: {
      model: "字符串题先确认单位：字符、单词、模式串还是编码后的状态。单位确定后，通常就是窗口、栈或双指针。",
      steps: [
        "明确是否允许额外空间；JavaScript 字符串不可变，通常转数组或直接构造结果。",
        "窗口题维护字符最后出现位置或频次，而不是反复截取字符串。",
        "单词题先 trim，再按连续空格切分，避免手写空格状态机出错。",
        "匹配题关注状态转移，不要在主循环里做大段回溯。"
      ],
      template: `let left = 0;
const last = new Map();
for (let right = 0; right < s.length; right += 1) {
  const ch = s[right];
  if (last.has(ch)) left = Math.max(left, last.get(ch) + 1);
  last.set(ch, right);
}`,
      mistakes: [
        "更新 left 时要取 Math.max，不能让左边界倒退。",
        "split(' ') 会产生空字符串，处理多空格时要过滤。",
        "不要把子串复制放进循环导致隐藏的 O(n^2)。"
      ]
    },
    problems: ["longest-substring", "reverse-words"]
  },
  {
    id: "stack",
    title: "栈、队列与单调结构",
    short: "最近关系、候选集",
    goal: "用栈表达最近匹配关系，用队列表达窗口顺序，用单调结构保留可能成为答案的候选。",
    signal: "看到括号匹配、下一个更大元素、窗口最大值、表达式求值，优先考虑栈或单调队列。",
    teaching: {
      model: "栈解决“最近未匹配”，单调栈/队列解决“保留仍有机会成为答案的元素”。每次弹出都意味着一个候选已经被证明无用。",
      steps: [
        "定义栈里存值还是下标；需要距离或回填答案时存下标。",
        "单调结构先处理弹出条件，再放入当前元素。",
        "滑动窗口最大值要在队头移除过期下标。",
        "括号题用映射表统一匹配关系。"
      ],
      template: `const stack = [];
for (let i = 0; i < nums.length; i += 1) {
  while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
    const prev = stack.pop();
    ans[prev] = i - prev;
  }
  stack.push(i);
}`,
      mistakes: [
        "单调队列中队头过期判断必须先于读取答案。",
        "栈里如果存值，重复值场景可能丢失下标信息。",
        "括号匹配结束后栈必须为空。"
      ]
    },
    problems: ["valid-parentheses", "sliding-window-max", "daily-temperatures"]
  },
  {
    id: "list",
    title: "链表",
    short: "指针重连、虚拟头",
    goal: "练熟指针保存顺序、虚拟头节点、快慢指针和链表区间反转。",
    signal: "看到删除、反转、环、相交、倒数第 k 个，先画节点引用关系。",
    teaching: {
      model: "链表题的难点不在算法，而在引用断开前保存 next。所有重连都按“保存、改边、前进”三步写。",
      steps: [
        "涉及头节点变化时使用 dummy，减少分支。",
        "反转时先保存 next，再让 curr.next 指向 prev。",
        "快慢指针题先定义两指针的距离含义，再启动循环。",
        "每次改指针后用两三个节点手推，确认没有断链。"
      ],
      template: `let prev = null;
let curr = head;
while (curr) {
  const next = curr.next;
  curr.next = prev;
  prev = curr;
  curr = next;
}
return prev;`,
      mistakes: [
        "curr.next 改掉之前必须保存 next。",
        "删除节点时要返回 dummy.next，而不是原 head。",
        "环形链表不要用值判断，要用节点引用判断。"
      ]
    },
    problems: ["reverse-list"]
  },
  {
    id: "tree",
    title: "二叉树",
    short: "递归定义、层序遍历",
    goal: "把树题拆成当前节点要做什么、左右子树返回什么、遍历顺序是什么。",
    signal: "看到高度、路径、最近公共祖先、层序输出、序列化，先选 DFS 还是 BFS。",
    teaching: {
      model: "树的递归函数必须有清晰返回值。自顶向下传状态，自底向上收集答案；层级问题通常 BFS 更直接。",
      steps: [
        "先写空节点返回值，这是整题边界。",
        "明确递归函数语义：输入节点，返回高度、路径和、是否平衡，还是修改全局答案。",
        "层序遍历固定用队列加当前层长度。",
        "路径题注意回溯恢复状态。"
      ],
      template: `function dfs(root) {
  if (!root) return 0;
  const left = dfs(root.left);
  const right = dfs(root.right);
  return Math.max(left, right) + 1;
}`,
      mistakes: [
        "不要把节点值为 0 当作空节点。",
        "BFS 每层长度要在进入本层前固定。",
        "递归全局变量在多次调用前要重新初始化。"
      ]
    },
    problems: ["max-depth", "level-order"]
  },
  {
    id: "backtracking",
    title: "回溯",
    short: "选择、撤销、剪枝",
    goal: "掌握回溯三件事：路径、选择列表、终止条件，并用剪枝控制搜索规模。",
    signal: "看到所有组合、排列、子集、分割、棋盘搜索，优先建搜索树。",
    teaching: {
      model: "回溯是在 DFS 中穷举决策树。模板不是重点，重点是每一层代表什么，以及同层去重还是树枝去重。",
      steps: [
        "定义 path 表示已经做出的选择。",
        "定义 start 或 used：组合/子集用 start，排列用 used。",
        "进入下一层前 push，返回后 pop。",
        "剪枝条件必须保证不漏解。"
      ],
      template: `function backtrack(start) {
  ans.push([...path]);
  for (let i = start; i < nums.length; i += 1) {
    path.push(nums[i]);
    backtrack(i + 1);
    path.pop();
  }
}`,
      mistakes: [
        "收集答案时要拷贝 path，不能直接 push 引用。",
        "排列题不能用 start 替代 used。",
        "同层去重要先排序，再跳过相邻重复。"
      ]
    },
    problems: ["permute", "subsets"]
  },
  {
    id: "greedy",
    title: "贪心",
    short: "局部选择、交换论证",
    goal: "训练用局部最优推出全局最优，并能在面试里解释为什么选择不需要回头。",
    signal: "看到区间合并、跳跃覆盖、买卖股票、分发资源，先尝试维护当前最优边界。",
    teaching: {
      model: "贪心不是凭感觉选最大或最小，而是维护一个可证明的边界。常用证明是反证、交换论证或覆盖范围单调扩张。",
      steps: [
        "找可单调推进的状态，例如最远覆盖、当前结束时间、当前收益。",
        "每次只保留对未来最有利的候选。",
        "遇到区间题先排序，排序字段通常决定贪心策略。",
        "说不清证明时，先退回动态规划或搜索验证。"
      ],
      template: `let farthest = 0;
for (let i = 0; i <= farthest && i < nums.length; i += 1) {
  farthest = Math.max(farthest, i + nums[i]);
  if (farthest >= nums.length - 1) return true;
}
return false;`,
      mistakes: [
        "排序字段选错会让后续贪心无效。",
        "区间合并要更新右边界最大值，而不是简单替换。",
        "能局部最优不代表一定贪心，必须能说明不可逆。"
      ]
    },
    problems: ["can-jump", "merge-intervals"]
  },
  {
    id: "dp",
    title: "动态规划",
    short: "状态、转移、初始化",
    goal: "用五步法拆 DP：状态定义、转移方程、初始化、遍历顺序、返回值。",
    signal: "看到最值、方案数、是否可达、选择或不选择、前缀依赖，考虑 DP。",
    teaching: {
      model: "DP 的本质是复用子问题答案。写不出转移时，先问 dp[i] 到底代表什么；定义清楚后，转移通常自然出现。",
      steps: [
        "定义 dp 数组含义，必须能用一句话说明。",
        "列出最后一步选择，从前一个状态推到当前状态。",
        "初始化要覆盖最小规模输入。",
        "遍历顺序必须保证依赖状态已经算好。"
      ],
      template: `const dp = Array(amount + 1).fill(Infinity);
dp[0] = 0;
for (const coin of coins) {
  for (let x = coin; x <= amount; x += 1) {
    dp[x] = Math.min(dp[x], dp[x - coin] + 1);
  }
}`,
      mistakes: [
        "组合数和排列数的循环顺序不同。",
        "Infinity 状态转移前要确认可达。",
        "最长递增子序列的 O(n log n) tails 数组不是实际序列，只是长度证据。"
      ]
    },
    problems: ["climb-stairs", "coin-change", "length-of-lis"]
  },
  {
    id: "graph",
    title: "图论与搜索",
    short: "遍历、连通、拓扑",
    goal: "掌握网格 DFS/BFS、图建模、入度拓扑排序和 visited 状态设计。",
    signal: "看到连通块、岛屿、课程依赖、最短路径、状态转移图，先建点和边。",
    teaching: {
      model: "图题第一步是建模：节点是什么，边代表什么，visited 何时标记。网格题只是隐式图，四个方向就是边。",
      steps: [
        "网格 DFS/BFS 入队或递归前就标记 visited，避免重复进入。",
        "依赖关系题通常用有向图和入度数组。",
        "拓扑排序每弹出一个入度为 0 的点，就删除它的出边。",
        "最短路径无权图用 BFS，有权图才考虑 Dijkstra。"
      ],
      template: `const queue = [];
for (let i = 0; i < indegree.length; i += 1) {
  if (indegree[i] === 0) queue.push(i);
}
while (queue.length) {
  const node = queue.shift();
  for (const next of graph[node]) {
    indegree[next] -= 1;
    if (indegree[next] === 0) queue.push(next);
  }
}`,
      mistakes: [
        "课程表边的方向要统一：先修课指向后续课程更适合拓扑。",
        "DFS 改 grid 原值可以省 visited，但测试入参会被修改。",
        "queue.shift 在超大数据下慢，可用 head 指针。"
      ]
    },
    problems: ["num-islands", "course-schedule"]
  },
  {
    id: "heap",
    title: "堆与 Top K",
    short: "候选优先级",
    goal: "用堆或快速选择解决第 K 大、前 K 高频、数据流中位数这类候选集问题。",
    signal: "看到 Top K、实时最大/最小、合并有序流，考虑堆；只求第 K 个也可考虑快速选择。",
    teaching: {
      model: "堆维护的是“当前最值得被取出的候选”。JavaScript 没有内置堆，面试中可以手写小根堆，或在静态数组上用快速选择。",
      steps: [
        "如果只要第 K 大，快速选择平均 O(n) 更轻。",
        "如果要持续维护 Top K，用大小为 K 的小根堆。",
        "比较器要稳定表达优先级，例如频次优先、数值次之。",
        "堆题要熟悉上浮、下沉两个操作。"
      ],
      template: `function partition(nums, left, right) {
  const pivot = nums[right];
  let store = left;
  for (let i = left; i < right; i += 1) {
    if (nums[i] <= pivot) {
      [nums[store], nums[i]] = [nums[i], nums[store]];
      store += 1;
    }
  }
  [nums[store], nums[right]] = [nums[right], nums[store]];
  return store;
}`,
      mistakes: [
        "第 K 大对应升序下标 nums.length - k。",
        "快速选择需要循环缩小区间，不必完全排序。",
        "堆的比较方向和题意相反时很容易写错。"
      ]
    },
    problems: ["kth-largest"]
  }
];

const problems = [
  {
    id: "binary-search",
    number: 704,
    title: "二分查找",
    difficulty: "easy",
    chapter: "array",
    slug: "binary-search",
    fnName: "search",
    signature: "function search(nums, target)",
    tags: ["数组", "二分", "边界"],
    prompt: "给定升序数组 nums 和目标值 target，返回目标值下标；不存在返回 -1。",
    concepts: ["左闭右闭区间", "mid 防溢出写法", "循环不变量"],
    approach: [
      "定义 left 和 right 指向当前仍可能包含答案的闭区间。",
      "mid 命中直接返回；nums[mid] 小于 target 时排除左半边，否则排除右半边。",
      "循环退出说明区间为空，返回 -1。"
    ],
    complexity: "时间 O(log n)，空间 O(1)。",
    starterCode: `function search(nums, target) {
  // 在这里实现
}`,
    solutionCode: `function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}`,
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 }
    ]
  },
  {
    id: "min-subarray-len",
    number: 209,
    title: "长度最小的子数组",
    difficulty: "medium",
    chapter: "array",
    slug: "minimum-size-subarray-sum",
    fnName: "minSubArrayLen",
    signature: "function minSubArrayLen(target, nums)",
    tags: ["数组", "滑动窗口"],
    prompt: "给定正整数数组 nums 和 target，找出总和大于等于 target 的最短连续子数组长度；不存在返回 0。",
    concepts: ["连续子数组", "窗口收缩", "正数数组单调性"],
    approach: [
      "右指针不断加入元素并累加窗口和。",
      "当窗口和满足条件时，记录长度并移动左指针收缩。",
      "正数数组保证左指针右移后窗口和单调减少，滑窗成立。"
    ],
    complexity: "时间 O(n)，空间 O(1)。",
    starterCode: `function minSubArrayLen(target, nums) {
  // 在这里实现
}`,
    solutionCode: `function minSubArrayLen(target, nums) {
  let left = 0;
  let sum = 0;
  let best = Infinity;

  for (let right = 0; right < nums.length; right += 1) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left];
      left += 1;
    }
  }

  return best === Infinity ? 0 : best;
}`,
    tests: [
      { args: [7, [2, 3, 1, 2, 4, 3]], expected: 2 },
      { args: [4, [1, 4, 4]], expected: 1 },
      { args: [11, [1, 1, 1, 1, 1, 1, 1, 1]], expected: 0 }
    ]
  },
  {
    id: "container-water",
    number: 11,
    title: "盛最多水的容器",
    difficulty: "medium",
    chapter: "array",
    slug: "container-with-most-water",
    fnName: "maxArea",
    signature: "function maxArea(height)",
    tags: ["数组", "双指针", "贪心"],
    prompt: "给定每个位置的高度，选择两条线与 x 轴构成容器，返回最大容量。",
    concepts: ["左右夹逼", "短板决定容量", "剪枝证明"],
    approach: [
      "初始左右指针放在两端，当前面积由较短高度和宽度决定。",
      "每次移动较短的一侧，因为移动较高一侧只会让宽度变小且短板不变。",
      "遍历过程中更新最大面积。"
    ],
    complexity: "时间 O(n)，空间 O(1)。",
    starterCode: `function maxArea(height) {
  // 在这里实现
}`,
    solutionCode: `function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    if (height[left] < height[right]) left += 1;
    else right -= 1;
  }

  return best;
}`,
    tests: [
      { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { args: [[1, 1]], expected: 1 },
      { args: [[2, 3, 4, 5, 18, 17, 6]], expected: 17 }
    ]
  },
  {
    id: "three-sum",
    number: 15,
    title: "三数之和",
    difficulty: "medium",
    chapter: "array",
    slug: "3sum",
    fnName: "threeSum",
    signature: "function threeSum(nums)",
    tags: ["数组", "排序", "双指针", "去重"],
    prompt: "返回所有不重复的三元组，使得 a + b + c = 0。",
    concepts: ["排序归一化", "固定一个数", "同层去重"],
    approach: [
      "先排序，固定第一个数 i，再用 left/right 在右侧寻找两数和。",
      "sum 小于 0 移动 left，大于 0 移动 right，等于 0 收集答案。",
      "i、left、right 都要跳过重复值，避免重复三元组。"
    ],
    complexity: "时间 O(n^2)，空间取决于排序实现和答案规模。",
    comparator: "matrixSetSortedRows",
    starterCode: `function threeSum(nums) {
  // 在这里实现
}`,
    solutionCode: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const ans = [];

  for (let i = 0; i < nums.length - 2; i += 1) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    if (nums[i] > 0) break;

    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        ans.push([nums[i], nums[left], nums[right]]);
        left += 1;
        right -= 1;
        while (left < right && nums[left] === nums[left - 1]) left += 1;
        while (left < right && nums[right] === nums[right + 1]) right -= 1;
      } else if (sum < 0) {
        left += 1;
      } else {
        right -= 1;
      }
    }
  }

  return ans;
}`,
    tests: [
      { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { args: [[0, 1, 1]], expected: [] },
      { args: [[0, 0, 0, 0]], expected: [[0, 0, 0]] }
    ]
  },
  {
    id: "two-sum",
    number: 1,
    title: "两数之和",
    difficulty: "easy",
    chapter: "hash",
    slug: "two-sum",
    fnName: "twoSum",
    signature: "function twoSum(nums, target)",
    tags: ["哈希表", "数组"],
    prompt: "返回两个数的下标，使它们的和等于 target。每组输入只有一个答案，同一元素不能使用两次。",
    concepts: ["补数查询", "Map 存下标", "先查后放"],
    approach: [
      "遍历 nums，当前值需要的补数是 target - nums[i]。",
      "如果补数已经在 Map 中，返回补数下标和当前下标。",
      "否则把当前值和下标放入 Map，供后续元素查询。"
    ],
    complexity: "时间 O(n)，空间 O(n)。",
    comparator: "arrayAsSet",
    starterCode: `function twoSum(nums, target) {
  // 在这里实现
}`,
    solutionCode: `function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i += 1) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }

  return [];
}`,
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] }
    ]
  },
  {
    id: "group-anagrams",
    number: 49,
    title: "字母异位词分组",
    difficulty: "medium",
    chapter: "hash",
    slug: "group-anagrams",
    fnName: "groupAnagrams",
    signature: "function groupAnagrams(strs)",
    tags: ["哈希表", "字符串", "分组"],
    prompt: "把由相同字母组成的字符串分到同一组，返回所有分组。",
    concepts: ["排序签名", "频次签名", "Map 分桶"],
    approach: [
      "每个字符串排序后得到稳定 key，例如 eat、tea、ate 都变成 aet。",
      "Map 的 key 是签名，value 是同组字符串数组。",
      "遍历结束返回所有桶。"
    ],
    complexity: "设最长字符串长度为 k，总字符串数为 n，排序签名时间 O(nk log k)。",
    comparator: "groupAnagrams",
    starterCode: `function groupAnagrams(strs) {
  // 在这里实现
}`,
    solutionCode: `function groupAnagrams(strs) {
  const groups = new Map();

  for (const word of strs) {
    const key = word.split("").sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }

  return [...groups.values()];
}`,
    tests: [
      {
        args: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
      },
      { args: [[""]], expected: [[""]] },
      { args: [["a"]], expected: [["a"]] }
    ]
  },
  {
    id: "longest-substring",
    number: 3,
    title: "无重复字符的最长子串",
    difficulty: "medium",
    chapter: "string",
    slug: "longest-substring-without-repeating-characters",
    fnName: "lengthOfLongestSubstring",
    signature: "function lengthOfLongestSubstring(s)",
    tags: ["字符串", "滑动窗口", "Map"],
    prompt: "返回 s 中不含重复字符的最长子串长度。",
    concepts: ["字符最后位置", "左边界不回退", "窗口长度"],
    approach: [
      "用 Map 记录字符最后出现位置。",
      "当字符重复且位置在当前窗口内，把 left 移到重复字符后一位。",
      "每次扩张 right 后更新最大窗口长度。"
    ],
    complexity: "时间 O(n)，空间 O(min(n, 字符集大小))。",
    starterCode: `function lengthOfLongestSubstring(s) {
  // 在这里实现
}`,
    solutionCode: `function lengthOfLongestSubstring(s) {
  let left = 0;
  let best = 0;
  const last = new Map();

  for (let right = 0; right < s.length; right += 1) {
    const ch = s[right];
    if (last.has(ch)) left = Math.max(left, last.get(ch) + 1);
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }

  return best;
}`,
    tests: [
      { args: ["abcabcbb"], expected: 3 },
      { args: ["bbbbb"], expected: 1 },
      { args: ["pwwkew"], expected: 3 }
    ]
  },
  {
    id: "reverse-words",
    number: 151,
    title: "反转字符串中的单词",
    difficulty: "medium",
    chapter: "string",
    slug: "reverse-words-in-a-string",
    fnName: "reverseWords",
    signature: "function reverseWords(s)",
    tags: ["字符串", "双指针"],
    prompt: "反转字符串中的单词顺序，去除首尾空格，并把单词间多个空格压缩为一个。",
    concepts: ["trim", "连续空格", "单词级反转"],
    approach: [
      "先 trim 去掉首尾空格。",
      "按一个或多个空白字符切分成单词。",
      "反转单词数组后用单个空格拼接。"
    ],
    complexity: "时间 O(n)，空间 O(n)。",
    starterCode: `function reverseWords(s) {
  // 在这里实现
}`,
    solutionCode: `function reverseWords(s) {
  return s.trim().split(/\\s+/).reverse().join(" ");
}`,
    tests: [
      { args: ["the sky is blue"], expected: "blue is sky the" },
      { args: ["  hello world  "], expected: "world hello" },
      { args: ["a good   example"], expected: "example good a" }
    ]
  },
  {
    id: "valid-parentheses",
    number: 20,
    title: "有效的括号",
    difficulty: "easy",
    chapter: "stack",
    slug: "valid-parentheses",
    fnName: "isValid",
    signature: "function isValid(s)",
    tags: ["栈", "字符串"],
    prompt: "判断只包含 ()[]{} 的字符串是否有效：开闭顺序正确，且每个括号都能匹配。",
    concepts: ["最近未匹配", "栈顶匹配", "映射表"],
    approach: [
      "遇到左括号入栈。",
      "遇到右括号时检查栈顶是否是对应左括号，不匹配直接返回 false。",
      "遍历结束后栈为空才有效。"
    ],
    complexity: "时间 O(n)，空间 O(n)。",
    starterCode: `function isValid(s) {
  // 在这里实现
}`,
    solutionCode: `function isValid(s) {
  const pairs = new Map([
    [")", "("],
    ["]", "["],
    ["}", "{"]
  ]);
  const stack = [];

  for (const ch of s) {
    if (!pairs.has(ch)) {
      stack.push(ch);
    } else if (stack.pop() !== pairs.get(ch)) {
      return false;
    }
  }

  return stack.length === 0;
}`,
    tests: [
      { args: ["()[]{}"], expected: true },
      { args: ["(]"], expected: false },
      { args: ["([)]"], expected: false }
    ]
  },
  {
    id: "sliding-window-max",
    number: 239,
    title: "滑动窗口最大值",
    difficulty: "hard",
    chapter: "stack",
    slug: "sliding-window-maximum",
    fnName: "maxSlidingWindow",
    signature: "function maxSlidingWindow(nums, k)",
    tags: ["单调队列", "数组", "窗口"],
    prompt: "给定数组 nums 和窗口大小 k，返回每个窗口中的最大值。",
    concepts: ["队列存下标", "队头最大", "移除过期元素"],
    approach: [
      "队列保持下标对应的值单调递减，队头就是当前窗口最大值。",
      "新元素进入前，从队尾弹出所有小于等于它的元素。",
      "每轮移除队头中过期下标，窗口形成后读取队头。"
    ],
    complexity: "时间 O(n)，空间 O(k)。",
    starterCode: `function maxSlidingWindow(nums, k) {
  // 在这里实现
}`,
    solutionCode: `function maxSlidingWindow(nums, k) {
  const deque = [];
  const ans = [];
  let head = 0;

  for (let i = 0; i < nums.length; i += 1) {
    while (head < deque.length && deque[head] <= i - k) head += 1;
    while (head < deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    deque.push(i);
    if (i >= k - 1) ans.push(nums[deque[head]]);
  }

  return ans;
}`,
    tests: [
      { args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] },
      { args: [[1], 1], expected: [1] },
      { args: [[9, 11], 2], expected: [11] }
    ]
  },
  {
    id: "daily-temperatures",
    number: 739,
    title: "每日温度",
    difficulty: "medium",
    chapter: "stack",
    slug: "daily-temperatures",
    fnName: "dailyTemperatures",
    signature: "function dailyTemperatures(temperatures)",
    tags: ["单调栈", "数组"],
    prompt: "返回每一天需要等待多少天才会遇到更高温度；之后没有更高温度则为 0。",
    concepts: ["下一个更大元素", "栈存下标", "回填答案"],
    approach: [
      "栈中保存还没找到更高温度的日期下标，温度单调递减。",
      "当前温度大于栈顶温度时，栈顶日期的答案就是当前距离。",
      "当前下标入栈，等待后续更高温。"
    ],
    complexity: "时间 O(n)，空间 O(n)。",
    starterCode: `function dailyTemperatures(temperatures) {
  // 在这里实现
}`,
    solutionCode: `function dailyTemperatures(temperatures) {
  const ans = Array(temperatures.length).fill(0);
  const stack = [];

  for (let i = 0; i < temperatures.length; i += 1) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }

  return ans;
}`,
    tests: [
      { args: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0] },
      { args: [[30, 40, 50, 60]], expected: [1, 1, 1, 0] },
      { args: [[30, 60, 90]], expected: [1, 1, 0] }
    ]
  },
  {
    id: "reverse-list",
    number: 206,
    title: "反转链表",
    difficulty: "easy",
    chapter: "list",
    slug: "reverse-linked-list",
    fnName: "reverseList",
    signature: "function reverseList(head)",
    tags: ["链表", "指针"],
    prompt: "给定单链表头节点 head，反转链表并返回新的头节点。测试区用数组表示链表。",
    concepts: ["保存 next", "三指针", "返回 prev"],
    approach: [
      "prev 指向已经反转好的前缀，curr 指向当前节点。",
      "先保存 curr.next，再把 curr.next 指向 prev。",
      "prev 和 curr 同步前进，直到 curr 为空。"
    ],
    complexity: "时间 O(n)，空间 O(1)。",
    harness: "linkedList",
    starterCode: `function reverseList(head) {
  // 可直接使用 ListNode
}`,
    solutionCode: `function reverseList(head) {
  let prev = null;
  let curr = head;

  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  return prev;
}`,
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[1, 2]], expected: [2, 1] },
      { args: [[]], expected: [] }
    ]
  },
  {
    id: "max-depth",
    number: 104,
    title: "二叉树的最大深度",
    difficulty: "easy",
    chapter: "tree",
    slug: "maximum-depth-of-binary-tree",
    fnName: "maxDepth",
    signature: "function maxDepth(root)",
    tags: ["二叉树", "DFS"],
    prompt: "返回二叉树的最大深度。测试区用 LeetCode 层序数组表示树。",
    concepts: ["递归返回高度", "空节点为 0", "后序思想"],
    approach: [
      "空节点高度为 0。",
      "当前节点高度等于左右子树最大高度加 1。",
      "递归返回根节点高度。"
    ],
    complexity: "时间 O(n)，递归栈空间 O(h)。",
    harness: "tree",
    starterCode: `function maxDepth(root) {
  // 可直接使用 TreeNode
}`,
    solutionCode: `function maxDepth(root) {
  if (!root) return 0;
  return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;
}`,
    tests: [
      { args: [[3, 9, 20, null, null, 15, 7]], expected: 3 },
      { args: [[1, null, 2]], expected: 2 },
      { args: [[]], expected: 0 }
    ]
  },
  {
    id: "level-order",
    number: 102,
    title: "二叉树的层序遍历",
    difficulty: "medium",
    chapter: "tree",
    slug: "binary-tree-level-order-traversal",
    fnName: "levelOrder",
    signature: "function levelOrder(root)",
    tags: ["二叉树", "BFS", "队列"],
    prompt: "按层从左到右返回二叉树节点值。",
    concepts: ["队列", "固定层大小", "逐层收集"],
    approach: [
      "根节点为空返回空数组。",
      "队列保存当前待访问节点，每轮先记录本层节点数。",
      "循环弹出本层节点，收集值并加入左右孩子。"
    ],
    complexity: "时间 O(n)，空间 O(n)。",
    harness: "tree",
    starterCode: `function levelOrder(root) {
  // 可直接使用 TreeNode
}`,
    solutionCode: `function levelOrder(root) {
  if (!root) return [];

  const ans = [];
  const queue = [root];
  let head = 0;

  while (head < queue.length) {
    const size = queue.length - head;
    const level = [];
    for (let i = 0; i < size; i += 1) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    ans.push(level);
  }

  return ans;
}`,
    tests: [
      { args: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [9, 20], [15, 7]] },
      { args: [[1]], expected: [[1]] },
      { args: [[]], expected: [] }
    ]
  },
  {
    id: "permute",
    number: 46,
    title: "全排列",
    difficulty: "medium",
    chapter: "backtracking",
    slug: "permutations",
    fnName: "permute",
    signature: "function permute(nums)",
    tags: ["回溯", "排列"],
    prompt: "返回数组 nums 的所有排列。nums 中元素互不相同。",
    concepts: ["used 数组", "路径拷贝", "树枝去重"],
    approach: [
      "path 长度等于 nums.length 时收集一个排列。",
      "每层遍历所有数字，跳过已经使用的数字。",
      "选择后递归，递归返回后撤销选择。"
    ],
    complexity: "时间 O(n * n!)，空间 O(n) 不含答案。",
    comparator: "matrixSet",
    starterCode: `function permute(nums) {
  // 在这里实现
}`,
    solutionCode: `function permute(nums) {
  const ans = [];
  const path = [];
  const used = Array(nums.length).fill(false);

  function dfs() {
    if (path.length === nums.length) {
      ans.push([...path]);
      return;
    }

    for (let i = 0; i < nums.length; i += 1) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      dfs();
      path.pop();
      used[i] = false;
    }
  }

  dfs();
  return ans;
}`,
    tests: [
      { args: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]] },
      { args: [[0, 1]], expected: [[0, 1], [1, 0]] }
    ]
  },
  {
    id: "subsets",
    number: 78,
    title: "子集",
    difficulty: "medium",
    chapter: "backtracking",
    slug: "subsets",
    fnName: "subsets",
    signature: "function subsets(nums)",
    tags: ["回溯", "子集"],
    prompt: "返回 nums 的所有子集，答案不能包含重复子集。",
    concepts: ["每个节点都是答案", "start 控制选择范围", "组合型搜索"],
    approach: [
      "进入每个递归节点时先收集当前 path。",
      "从 start 开始枚举后续数字，避免回头选择造成重复。",
      "选择、递归、撤销。"
    ],
    complexity: "时间 O(n * 2^n)，空间 O(n) 不含答案。",
    comparator: "matrixSetSortedRows",
    starterCode: `function subsets(nums) {
  // 在这里实现
}`,
    solutionCode: `function subsets(nums) {
  const ans = [];
  const path = [];

  function dfs(start) {
    ans.push([...path]);
    for (let i = start; i < nums.length; i += 1) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  }

  dfs(0);
  return ans;
}`,
    tests: [
      { args: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]] },
      { args: [[0]], expected: [[], [0]] }
    ]
  },
  {
    id: "can-jump",
    number: 55,
    title: "跳跃游戏",
    difficulty: "medium",
    chapter: "greedy",
    slug: "jump-game",
    fnName: "canJump",
    signature: "function canJump(nums)",
    tags: ["贪心", "数组"],
    prompt: "数组每个位置表示最大跳跃长度，判断是否能从下标 0 到达最后一个下标。",
    concepts: ["最远覆盖", "单调扩张", "可达边界"],
    approach: [
      "维护当前能到达的最远下标 farthest。",
      "遍历时只能访问 i <= farthest 的位置。",
      "每到一个可达位置，用 i + nums[i] 更新 farthest；覆盖末尾即可返回 true。"
    ],
    complexity: "时间 O(n)，空间 O(1)。",
    starterCode: `function canJump(nums) {
  // 在这里实现
}`,
    solutionCode: `function canJump(nums) {
  let farthest = 0;

  for (let i = 0; i < nums.length; i += 1) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
    if (farthest >= nums.length - 1) return true;
  }

  return true;
}`,
    tests: [
      { args: [[2, 3, 1, 1, 4]], expected: true },
      { args: [[3, 2, 1, 0, 4]], expected: false },
      { args: [[0]], expected: true }
    ]
  },
  {
    id: "merge-intervals",
    number: 56,
    title: "合并区间",
    difficulty: "medium",
    chapter: "greedy",
    slug: "merge-intervals",
    fnName: "merge",
    signature: "function merge(intervals)",
    tags: ["区间", "排序", "贪心"],
    prompt: "合并所有重叠区间并返回不重叠区间数组。",
    concepts: ["按左端点排序", "维护当前合并段", "更新右边界"],
    approach: [
      "按区间左端点升序排序。",
      "遍历区间，如果当前区间左端点大于答案最后区间右端点，开启新区间。",
      "否则合并，更新最后区间右端点为最大值。"
    ],
    complexity: "时间 O(n log n)，空间 O(n) 或取决于排序。",
    comparator: "matrixSet",
    starterCode: `function merge(intervals) {
  // 在这里实现
}`,
    solutionCode: `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const ans = [];

  for (const interval of intervals) {
    if (!ans.length || interval[0] > ans[ans.length - 1][1]) {
      ans.push([...interval]);
    } else {
      ans[ans.length - 1][1] = Math.max(ans[ans.length - 1][1], interval[1]);
    }
  }

  return ans;
}`,
    tests: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] }
    ]
  },
  {
    id: "climb-stairs",
    number: 70,
    title: "爬楼梯",
    difficulty: "easy",
    chapter: "dp",
    slug: "climbing-stairs",
    fnName: "climbStairs",
    signature: "function climbStairs(n)",
    tags: ["动态规划", "斐波那契"],
    prompt: "每次可以爬 1 或 2 阶，返回爬到第 n 阶的方法数。",
    concepts: ["dp[i] 含义", "前两项初始化", "滚动变量"],
    approach: [
      "到第 i 阶的最后一步来自 i - 1 或 i - 2。",
      "因此 dp[i] = dp[i - 1] + dp[i - 2]。",
      "只依赖前两项，可以用两个变量滚动。"
    ],
    complexity: "时间 O(n)，空间 O(1)。",
    starterCode: `function climbStairs(n) {
  // 在这里实现
}`,
    solutionCode: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;

  for (let i = 3; i <= n; i += 1) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }

  return prev1;
}`,
    tests: [
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [10], expected: 89 }
    ]
  },
  {
    id: "coin-change",
    number: 322,
    title: "零钱兑换",
    difficulty: "medium",
    chapter: "dp",
    slug: "coin-change",
    fnName: "coinChange",
    signature: "function coinChange(coins, amount)",
    tags: ["动态规划", "完全背包"],
    prompt: "给定硬币面额 coins 和总金额 amount，返回凑成总金额所需的最少硬币数；不能凑成返回 -1。",
    concepts: ["完全背包", "最小值状态", "Infinity 初始化"],
    approach: [
      "dp[x] 表示凑成金额 x 的最少硬币数。",
      "dp[0] = 0，其余初始化为 Infinity。",
      "对每个金额尝试每枚硬币，用 dp[x - coin] + 1 更新 dp[x]。"
    ],
    complexity: "时间 O(amount * coins.length)，空间 O(amount)。",
    starterCode: `function coinChange(coins, amount) {
  // 在这里实现
}`,
    solutionCode: `function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let x = 1; x <= amount; x += 1) {
    for (const coin of coins) {
      if (x >= coin) dp[x] = Math.min(dp[x], dp[x - coin] + 1);
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    tests: [
      { args: [[1, 2, 5], 11], expected: 3 },
      { args: [[2], 3], expected: -1 },
      { args: [[1], 0], expected: 0 }
    ]
  },
  {
    id: "length-of-lis",
    number: 300,
    title: "最长递增子序列",
    difficulty: "medium",
    chapter: "dp",
    slug: "longest-increasing-subsequence",
    fnName: "lengthOfLIS",
    signature: "function lengthOfLIS(nums)",
    tags: ["动态规划", "二分"],
    prompt: "返回 nums 中最长严格递增子序列的长度。",
    concepts: ["tails 数组", "二分替换", "严格递增"],
    approach: [
      "tails[len] 表示长度为 len + 1 的递增子序列末尾最小值。",
      "遍历每个数，用二分找到第一个大于等于它的位置并替换。",
      "tails 长度就是 LIS 长度。"
    ],
    complexity: "时间 O(n log n)，空间 O(n)。",
    starterCode: `function lengthOfLIS(nums) {
  // 在这里实现
}`,
    solutionCode: `function lengthOfLIS(nums) {
  const tails = [];

  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    tails[left] = num;
  }

  return tails.length;
}`,
    tests: [
      { args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { args: [[0, 1, 0, 3, 2, 3]], expected: 4 },
      { args: [[7, 7, 7, 7, 7, 7, 7]], expected: 1 }
    ]
  },
  {
    id: "num-islands",
    number: 200,
    title: "岛屿数量",
    difficulty: "medium",
    chapter: "graph",
    slug: "number-of-islands",
    fnName: "numIslands",
    signature: "function numIslands(grid)",
    tags: ["图", "DFS", "网格"],
    prompt: "给定由 '1' 和 '0' 组成的二维网格，返回岛屿数量。水平或垂直相邻的陆地连接成岛。",
    concepts: ["连通块", "四方向 DFS", "访问标记"],
    approach: [
      "遍历每个格子，遇到未访问陆地就发现一个新岛。",
      "从该格子 DFS/BFS，把整座岛标记为已访问。",
      "继续遍历，统计连通块数量。"
    ],
    complexity: "时间 O(mn)，空间 O(mn) 最坏递归栈或队列。",
    starterCode: `function numIslands(grid) {
  // 在这里实现
}`,
    solutionCode: `function numIslands(grid) {
  const rows = grid.length;
  const cols = rows ? grid[0].length : 0;
  let count = 0;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") return;
    grid[r][c] = "0";
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (grid[r][c] === "1") {
        count += 1;
        dfs(r, c);
      }
    }
  }

  return count;
}`,
    tests: [
      {
        args: [[["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"]]],
        expected: 1
      },
      {
        args: [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]],
        expected: 3
      }
    ]
  },
  {
    id: "course-schedule",
    number: 207,
    title: "课程表",
    difficulty: "medium",
    chapter: "graph",
    slug: "course-schedule",
    fnName: "canFinish",
    signature: "function canFinish(numCourses, prerequisites)",
    tags: ["图", "拓扑排序"],
    prompt: "给定课程数和先修关系，判断是否可以完成所有课程。",
    concepts: ["有向图", "入度", "拓扑排序"],
    approach: [
      "把先修课 pre 指向后续课 course，统计每门课入度。",
      "所有入度为 0 的课入队，表示可以先学。",
      "不断学习队头课程并降低后续课程入度；最终学完数量等于课程总数则无环。"
    ],
    complexity: "时间 O(V + E)，空间 O(V + E)。",
    starterCode: `function canFinish(numCourses, prerequisites) {
  // 在这里实现
}`,
    solutionCode: `function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = Array(numCourses).fill(0);

  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course] += 1;
  }

  const queue = [];
  for (let i = 0; i < numCourses; i += 1) {
    if (indegree[i] === 0) queue.push(i);
  }

  let learned = 0;
  for (let head = 0; head < queue.length; head += 1) {
    const node = queue[head];
    learned += 1;
    for (const next of graph[node]) {
      indegree[next] -= 1;
      if (indegree[next] === 0) queue.push(next);
    }
  }

  return learned === numCourses;
}`,
    tests: [
      { args: [2, [[1, 0]]], expected: true },
      { args: [2, [[1, 0], [0, 1]]], expected: false },
      { args: [5, [[1, 4], [2, 4], [3, 1], [3, 2]]], expected: true }
    ]
  },
  {
    id: "kth-largest",
    number: 215,
    title: "数组中的第 K 个最大元素",
    difficulty: "medium",
    chapter: "heap",
    slug: "kth-largest-element-in-an-array",
    fnName: "findKthLargest",
    signature: "function findKthLargest(nums, k)",
    tags: ["Top K", "快速选择", "堆"],
    prompt: "返回未排序数组中第 k 个最大的元素。",
    concepts: ["目标下标", "partition", "平均 O(n)"],
    approach: [
      "第 k 大等价于升序排序后下标 nums.length - k 的元素。",
      "用 partition 把 pivot 放到最终位置，只递归/循环目标所在半边。",
      "命中目标下标时返回。"
    ],
    complexity: "平均时间 O(n)，最坏 O(n^2)，空间 O(1)。",
    starterCode: `function findKthLargest(nums, k) {
  // 在这里实现
}`,
    solutionCode: `function findKthLargest(nums, k) {
  const target = nums.length - k;
  let left = 0;
  let right = nums.length - 1;

  function partition(l, r) {
    const pivot = nums[r];
    let store = l;
    for (let i = l; i < r; i += 1) {
      if (nums[i] <= pivot) {
        [nums[store], nums[i]] = [nums[i], nums[store]];
        store += 1;
      }
    }
    [nums[store], nums[r]] = [nums[r], nums[store]];
    return store;
  }

  while (left <= right) {
    const index = partition(left, right);
    if (index === target) return nums[index];
    if (index < target) left = index + 1;
    else right = index - 1;
  }
}`,
    tests: [
      { args: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
      { args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 }
    ]
  }
];

const problemMap = new Map(problems.map((problem) => [problem.id, problem]));
const chapterMap = new Map(chapters.map((chapter) => [chapter.id, chapter]));

const initialChapter = chapters[0];
const initialProblem = problemMap.get(initialChapter.problems[0]);

const state = {
  chapterId: localStorage.getItem(`${STORAGE_PREFIX}:chapter`) || initialChapter.id,
  problemId: localStorage.getItem(`${STORAGE_PREFIX}:problem`) || initialProblem.id,
  filter: "all",
  query: "",
  run: null
};

if (!chapterMap.has(state.chapterId)) state.chapterId = initialChapter.id;
if (!problemMap.has(state.problemId)) state.problemId = initialProblem.id;

const app = document.querySelector("#app");
let activeWorker = null;
let activeWorkerUrl = null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function difficultyLabel(difficulty) {
  return {
    easy: "简单",
    medium: "中等",
    hard: "困难"
  }[difficulty];
}

function getDoneSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(`${STORAGE_PREFIX}:done`) || "[]"));
  } catch {
    return new Set();
  }
}

function saveDoneSet(done) {
  localStorage.setItem(`${STORAGE_PREFIX}:done`, JSON.stringify([...done]));
}

function isDone(problemId) {
  return getDoneSet().has(problemId);
}

function getCode(problem) {
  return localStorage.getItem(`${STORAGE_PREFIX}:code:${problem.id}`) || problem.starterCode;
}

function saveCode(problemId, code) {
  localStorage.setItem(`${STORAGE_PREFIX}:code:${problemId}`, code);
}

function persistPosition() {
  localStorage.setItem(`${STORAGE_PREFIX}:chapter`, state.chapterId);
  localStorage.setItem(`${STORAGE_PREFIX}:problem`, state.problemId);
}

function chapterProgress(chapter) {
  const done = getDoneSet();
  const total = chapter.problems.length;
  const completed = chapter.problems.filter((id) => done.has(id)).length;
  return { completed, total };
}

function allProgress() {
  const done = getDoneSet();
  return {
    completed: problems.filter((problem) => done.has(problem.id)).length,
    total: problems.length
  };
}

function currentChapter() {
  return chapterMap.get(state.chapterId) || initialChapter;
}

function currentProblem() {
  return problemMap.get(state.problemId) || initialProblem;
}

function matchesQuery(problem, query) {
  const text = [
    problem.number,
    problem.title,
    problem.tags.join(" "),
    chapterMap.get(problem.chapter)?.title || ""
  ]
    .join(" ")
    .toLowerCase();
  return text.includes(query.trim().toLowerCase());
}

function visibleProblems() {
  const query = state.query.trim();
  const source = query ? problems : currentChapter().problems.map((id) => problemMap.get(id));
  return source.filter((problem) => {
    const byDifficulty = state.filter === "all" || problem.difficulty === state.filter;
    const byQuery = !query || matchesQuery(problem, query);
    return byDifficulty && byQuery;
  });
}

function renderList(items) {
  return `<ul class="bullet-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderChapterButtons() {
  return chapters
    .map((chapter, index) => {
      const progress = chapterProgress(chapter);
      const active = chapter.id === state.chapterId ? " active" : "";
      const ready = progress.completed === progress.total && progress.total > 0 ? " ready" : "";
      return `
        <button class="chapter-button${active}" data-action="select-chapter" data-chapter="${chapter.id}">
          <span class="chapter-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="chapter-text">
            <span class="chapter-title">${escapeHtml(chapter.title)}</span>
            <span class="chapter-count">${progress.completed}/${progress.total} · ${escapeHtml(chapter.short)}</span>
          </span>
          <span class="done-dot${ready}"></span>
        </button>
      `;
    })
    .join("");
}

function renderProblemList() {
  const list = visibleProblems();
  if (!list.length) {
    return `<div class="empty-state">当前筛选没有匹配题目。</div>`;
  }

  return list
    .map((problem) => {
      const active = problem.id === state.problemId ? " active" : "";
      const done = isDone(problem.id) ? "已完成" : "未完成";
      const chapterTitle = chapterMap.get(problem.chapter)?.title || "";
      return `
        <button class="problem-button${active}" data-action="select-problem" data-problem="${problem.id}">
          <span class="problem-topline">
            <span class="problem-name">${problem.number}. ${escapeHtml(problem.title)}</span>
            <span class="badge ${problem.difficulty}">${difficultyLabel(problem.difficulty)}</span>
          </span>
          <span class="problem-meta">${escapeHtml(chapterTitle)} · ${done}</span>
          <span class="tag-row">
            ${problem.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </span>
        </button>
      `;
    })
    .join("");
}

function renderMethodStrip(chapter) {
  return `
    <section class="method-strip" aria-label="章节训练方法">
      <div class="method-item">
        <strong>识别</strong>
        <span>${escapeHtml(chapter.signal)}</span>
      </div>
      <div class="method-item">
        <strong>拆解</strong>
        <span>${escapeHtml(chapter.teaching.model)}</span>
      </div>
      <div class="method-item">
        <strong>节奏</strong>
        <span>先复述题意，再写暴力，再套模型，最后用边界样例复盘。</span>
      </div>
    </section>
  `;
}

function renderProblemDetail(problem, chapter) {
  const done = isDone(problem.id);
  const leetcodeUrl = `https://leetcode.cn/problems/${problem.slug}/`;
  return `
    <article class="detail-inner">
      <div class="detail-title-row">
        <div>
          <div class="lesson-kicker">${escapeHtml(chapter.title)}</div>
          <h3>${problem.number}. ${escapeHtml(problem.title)}</h3>
          <div class="problem-meta">
            <span class="badge ${problem.difficulty}">${difficultyLabel(problem.difficulty)}</span>
            <span>${escapeHtml(problem.signature)}</span>
          </div>
        </div>
        <div class="detail-actions">
          <a class="text-button" href="${leetcodeUrl}" target="_blank" rel="noreferrer">LeetCode</a>
          <button class="icon-button ${done ? "success" : ""}" data-action="toggle-done" title="切换完成状态" aria-label="切换完成状态">
            ${done ? "✓" : "○"}
          </button>
        </div>
      </div>

      <section class="content-block">
        <h4>题目</h4>
        <p>${escapeHtml(problem.prompt)}</p>
      </section>

      <section class="content-block">
        <h4>考点</h4>
        <div class="tag-row">${problem.concepts.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}</div>
      </section>

      <section class="content-block">
        <h4>解题思路</h4>
        ${renderList(problem.approach)}
      </section>

      <section class="content-block">
        <h4>复杂度</h4>
        <p>${escapeHtml(problem.complexity)}</p>
      </section>

      <details class="solution">
        <summary>参考题解</summary>
        <div class="solution-body">
          ${renderList(problem.approach)}
          <pre class="code-reference"><code>${escapeHtml(problem.solutionCode)}</code></pre>
          <button class="text-button primary" data-action="load-solution">载入参考实现</button>
        </div>
      </details>
    </article>
  `;
}

function renderTeaching(chapter) {
  return `
    <section class="detail-inner">
      <div class="content-block">
        <h4>章节教学</h4>
        <p>${escapeHtml(chapter.goal)}</p>
      </div>
      <div class="content-block">
        <h4>核心模型</h4>
        <p>${escapeHtml(chapter.teaching.model)}</p>
      </div>
      <div class="content-block">
        <h4>做题步骤</h4>
        ${renderList(chapter.teaching.steps)}
      </div>
      <div class="content-block">
        <h4>模板</h4>
        <pre class="code-reference"><code>${escapeHtml(chapter.teaching.template)}</code></pre>
      </div>
      <div class="content-block">
        <h4>面试易错点</h4>
        ${renderList(chapter.teaching.mistakes)}
      </div>
    </section>
  `;
}

function formatValue(value) {
  return JSON.stringify(value, null, 2);
}

function renderTests(problem, run) {
  if (run?.status === "running") {
    return `
      <div class="result-summary">运行中<span>Web Worker</span></div>
      <div class="tests">${renderStaticCases(problem)}</div>
    `;
  }

  if (run?.status === "timeout") {
    return `
      <div class="result-summary bad">执行超时<span>${run.elapsed}ms</span></div>
      <div class="tests">
        <div class="test-card error">
          <div class="test-line"><span>错误</span><strong>代码执行超过时间限制，已终止。</strong></div>
        </div>
        ${renderStaticCases(problem)}
      </div>
    `;
  }

  if (run?.status === "error") {
    return `
      <div class="result-summary bad">运行失败<span>${run.elapsed || 0}ms</span></div>
      <div class="tests">
        <div class="test-card error">
          <div class="test-line"><span>错误</span><strong>${escapeHtml(run.message)}</strong></div>
        </div>
        ${renderStaticCases(problem)}
      </div>
    `;
  }

  if (run?.status === "done") {
    const good = run.passed === run.total;
    return `
      <div class="result-summary ${good ? "good" : "bad"}">
        <strong>${run.passed}/${run.total} 通过</strong>
        <span>${run.elapsed}ms</span>
      </div>
      <div class="tests">
        ${run.results
          .map(
            (item, index) => `
            <div class="test-card ${item.pass ? "pass" : "fail"}">
              <div class="test-line"><span>用例 ${index + 1}</span><strong>${item.pass ? "通过" : "未通过"}</strong></div>
              <div class="test-line"><span>输入</span><code>${escapeHtml(formatValue(item.args))}</code></div>
              <div class="test-line"><span>期望</span><code>${escapeHtml(formatValue(item.expected))}</code></div>
              <div class="test-line"><span>实际</span><code>${escapeHtml(formatValue(item.actual))}</code></div>
              ${item.error ? `<div class="test-line"><span>错误</span><code>${escapeHtml(item.error)}</code></div>` : ""}
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  return `<div class="tests">${renderStaticCases(problem)}</div>`;
}

function renderStaticCases(problem) {
  return `
    <h4>样例检测</h4>
    ${problem.tests
      .map(
        (test, index) => `
        <div class="test-card">
          <div class="test-line"><span>用例 ${index + 1}</span><code>${escapeHtml(formatValue(test.args))}</code></div>
          <div class="test-line"><span>期望</span><code>${escapeHtml(formatValue(test.expected))}</code></div>
        </div>
      `
      )
      .join("")}
  `;
}

function renderIde(problem) {
  const run = state.run?.problemId === problem.id ? state.run : null;
  return `
    <aside class="ide" aria-label="代码编辑器">
      <div class="ide-header">
        <div class="ide-title">
          <strong>JavaScript IDE</strong>
          <span class="badge ${problem.difficulty}">${difficultyLabel(problem.difficulty)}</span>
        </div>
        <div class="signature">${escapeHtml(problem.signature)}</div>
        <div class="toolbar">
          <button class="icon-button primary" data-action="run" title="运行样例" aria-label="运行样例">▶ 运行</button>
          <button class="icon-button" data-action="reset-code" title="重置代码" aria-label="重置代码">↺ 重置</button>
          <button class="icon-button" data-action="copy-code" title="复制代码" aria-label="复制代码">□ 复制</button>
        </div>
      </div>
      <div class="editor-wrap">
        <textarea id="editor" class="editor" spellcheck="false" data-problem="${problem.id}">${escapeHtml(getCode(problem))}</textarea>
      </div>
      <div class="ide-footer" id="results">
        ${renderTests(problem, run)}
      </div>
    </aside>
  `;
}

function render(focus) {
  const chapter = currentChapter();
  const problem = currentProblem();
  const progress = allProgress();
  const chapterDone = chapterProgress(chapter);

  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">LC</div>
          <div>
            <h1>LeetCode 面试训练舱</h1>
            <p>题单 · 教学 · 题解 · 本地检测</p>
          </div>
        </div>
        <label class="search" for="globalSearch">
          <input id="globalSearch" value="${escapeHtml(state.query)}" placeholder="搜索题号 / 题名 / 考点" autocomplete="off" />
          <span>⌕</span>
        </label>
        <div class="stats">
          <div class="stat"><strong>${progress.completed}/${progress.total}</strong><span>总进度</span></div>
          <div class="stat"><strong>${chapterDone.completed}/${chapterDone.total}</strong><span>本章</span></div>
          <div class="stat"><strong>${problems.length}</strong><span>高频题</span></div>
        </div>
      </header>

      <main class="workspace">
        <nav class="rail" aria-label="章节导航">
          ${renderChapterButtons()}
        </nav>

        <section class="lesson">
          <header class="lesson-header">
            <div class="lesson-kicker">Interview Roadmap</div>
            <h2>${escapeHtml(chapter.title)}</h2>
            <p>${escapeHtml(chapter.goal)}</p>
          </header>
          ${renderMethodStrip(chapter)}
          <div class="lesson-body">
            <div class="problem-list">
              <div class="filter-row">
                ${["all", "easy", "medium", "hard"]
                  .map(
                    (item) => `
                    <button class="chip ${state.filter === item ? "active" : ""}" data-action="filter" data-filter="${item}">
                      ${item === "all" ? "全部" : difficultyLabel(item)}
                    </button>
                  `
                  )
                  .join("")}
              </div>
              ${renderProblemList()}
            </div>
            <div class="detail">
              ${renderTeaching(chapter)}
              ${renderProblemDetail(problem, chapterMap.get(problem.chapter) || chapter)}
            </div>
          </div>
          <div class="source-note">
            章节组织参考公开刷题路线；本站笔记为原创压缩版。延伸阅读：
            <a href="https://www.programmercarl.com/" target="_blank" rel="noreferrer">代码随想录</a>
          </div>
        </section>

        ${renderIde(problem)}
      </main>
    </div>
  `;

  if (focus?.id) {
    const el = document.getElementById(focus.id);
    if (el) {
      el.focus();
      if (typeof focus.start === "number") el.setSelectionRange(focus.start, focus.end ?? focus.start);
    }
  }
}

function selectChapter(chapterId) {
  const chapter = chapterMap.get(chapterId);
  if (!chapter) return;
  state.chapterId = chapterId;
  const firstProblem = chapter.problems.find((id) => problemMap.has(id));
  if (firstProblem) state.problemId = firstProblem;
  state.run = null;
  persistPosition();
  render();
}

function selectProblem(problemId) {
  const problem = problemMap.get(problemId);
  if (!problem) return;
  state.problemId = problemId;
  state.chapterId = problem.chapter;
  state.run = null;
  persistPosition();
  render();
}

function toggleDone() {
  const done = getDoneSet();
  if (done.has(state.problemId)) done.delete(state.problemId);
  else done.add(state.problemId);
  saveDoneSet(done);
  render();
}

function runnerSource() {
  return `
    function ListNode(val, next = null) {
      this.val = val;
      this.next = next;
    }
    function TreeNode(val, left = null, right = null) {
      this.val = val;
      this.left = left;
      this.right = right;
    }
    self.ListNode = ListNode;
    self.TreeNode = TreeNode;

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
        if (seen.has(head)) throw new Error("链表存在环，无法序列化");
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
        return listToArray(fn(arrayToList(args[0])));
      }
      if (harness === "tree") {
        return fn(buildTree(args[0]));
      }
      return fn(...args);
    }

    self.onmessage = (event) => {
      const { code, fnName, tests, harness, comparator } = event.data;
      const started = performance.now();
      try {
        const factory = new Function(code + "\\n; return typeof " + fnName + " === 'function' ? " + fnName + " : undefined;");
        const fn = factory();
        if (typeof fn !== "function") {
          throw new Error("没有找到函数 " + fnName);
        }

        const results = tests.map((test) => {
          const args = clone(test.args);
          const expected = clone(test.expected);
          try {
            const actual = runHarness(fn, harness, args);
            return {
              args: test.args,
              expected: test.expected,
              actual,
              pass: compare(actual, expected, comparator || "sameValue")
            };
          } catch (error) {
            return {
              args: test.args,
              expected: test.expected,
              actual: null,
              pass: false,
              error: error && error.message ? error.message : String(error)
            };
          }
        });

        self.postMessage({
          status: "done",
          elapsed: Math.round(performance.now() - started),
          total: results.length,
          passed: results.filter((result) => result.pass).length,
          results
        });
      } catch (error) {
        self.postMessage({
          status: "error",
          elapsed: Math.round(performance.now() - started),
          message: error && error.message ? error.message : String(error)
        });
      }
    };
  `;
}

function terminateWorker() {
  if (activeWorker) {
    activeWorker.terminate();
    activeWorker = null;
  }
  if (activeWorkerUrl) {
    URL.revokeObjectURL(activeWorkerUrl);
    activeWorkerUrl = null;
  }
}

function runCurrentProblem() {
  const problem = currentProblem();
  const editor = document.querySelector("#editor");
  const code = editor?.value || getCode(problem);
  saveCode(problem.id, code);

  terminateWorker();
  state.run = { problemId: problem.id, status: "running" };
  render();

  const blob = new Blob([runnerSource()], { type: "text/javascript" });
  activeWorkerUrl = URL.createObjectURL(blob);
  activeWorker = new Worker(activeWorkerUrl);
  const started = performance.now();

  const timeout = setTimeout(() => {
    terminateWorker();
    state.run = {
      problemId: problem.id,
      status: "timeout",
      elapsed: Math.round(performance.now() - started)
    };
    render();
  }, 2200);

  activeWorker.onmessage = (event) => {
    clearTimeout(timeout);
    terminateWorker();
    state.run = { problemId: problem.id, ...event.data };
    render();
  };

  activeWorker.onerror = (event) => {
    clearTimeout(timeout);
    terminateWorker();
    state.run = {
      problemId: problem.id,
      status: "error",
      elapsed: Math.round(performance.now() - started),
      message: event.message || "Worker 执行失败"
    };
    render();
  };

  activeWorker.postMessage({
    code,
    fnName: problem.fnName,
    harness: problem.harness || "normal",
    comparator: problem.comparator || "sameValue",
    tests: problem.tests
  });
}

app.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "select-chapter") {
    selectChapter(target.dataset.chapter);
  }

  if (action === "select-problem") {
    selectProblem(target.dataset.problem);
  }

  if (action === "filter") {
    state.filter = target.dataset.filter;
    render();
  }

  if (action === "toggle-done") {
    toggleDone();
  }

  if (action === "run") {
    runCurrentProblem();
  }

  if (action === "reset-code") {
    const problem = currentProblem();
    saveCode(problem.id, problem.starterCode);
    state.run = null;
    render();
  }

  if (action === "load-solution") {
    const problem = currentProblem();
    saveCode(problem.id, problem.solutionCode);
    state.run = null;
    render();
  }

  if (action === "copy-code") {
    const editor = document.querySelector("#editor");
    if (editor) {
      await navigator.clipboard?.writeText(editor.value);
      target.textContent = "✓ 已复制";
      setTimeout(() => {
        target.textContent = "□ 复制";
      }, 900);
    }
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id === "editor") {
    saveCode(event.target.dataset.problem, event.target.value);
  }

  if (event.target.id === "globalSearch") {
    state.query = event.target.value;
    const focus = {
      id: "globalSearch",
      start: event.target.selectionStart,
      end: event.target.selectionEnd
    };
    render(focus);
  }
});

app.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    event.preventDefault();
    runCurrentProblem();
  }
});

render();
