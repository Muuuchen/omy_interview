export const cppBank = {
  "binary-search": {
    returnType: "int",
    params: [
      { name: "nums", type: "vector<int>&" },
      { name: "target", type: "int" }
    ],
    signature: "int search(vector<int>& nums, int target)",
    starterCode: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0, right = (int)nums.size() - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
};`
  },
  "search-range": {
    returnType: "vector<int>",
    params: [
      { name: "nums", type: "vector<int>&" },
      { name: "target", type: "int" }
    ],
    signature: "vector<int> searchRange(vector<int>& nums, int target)",
    starterCode: `class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int lowerBound(vector<int>& nums, int target) {
        int left = 0, right = nums.size();
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) left = mid + 1;
            else right = mid;
        }
        return left;
    }

    vector<int> searchRange(vector<int>& nums, int target) {
        int left = lowerBound(nums, target);
        if (left == (int)nums.size() || nums[left] != target) return {-1, -1};
        int right = lowerBound(nums, target + 1) - 1;
        return {left, right};
    }
};`
  },
  "sorted-squares": {
    returnType: "vector<int>",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "vector<int> sortedSquares(vector<int>& nums)",
    starterCode: `class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        int left = 0, right = nums.size() - 1;
        vector<int> ans(nums.size());
        for (int pos = nums.size() - 1; pos >= 0; --pos) {
            if (abs(nums[left]) > abs(nums[right])) {
                ans[pos] = nums[left] * nums[left];
                ++left;
            } else {
                ans[pos] = nums[right] * nums[right];
                --right;
            }
        }
        return ans;
    }
};`
  },
  "move-zeroes": {
    returnType: "void",
    outputArg: 0,
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "void moveZeroes(vector<int>& nums)",
    starterCode: `class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int write = 0;
        for (int num : nums) {
            if (num != 0) nums[write++] = num;
        }
        while (write < (int)nums.size()) nums[write++] = 0;
    }
};`
  },
  "min-subarray-len": {
    returnType: "int",
    params: [
      { name: "target", type: "int" },
      { name: "nums", type: "vector<int>&" }
    ],
    signature: "int minSubArrayLen(int target, vector<int>& nums)",
    starterCode: `class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int left = 0, sum = 0, best = INT_MAX;
        for (int right = 0; right < (int)nums.size(); ++right) {
            sum += nums[right];
            while (sum >= target) {
                best = min(best, right - left + 1);
                sum -= nums[left++];
            }
        }
        return best == INT_MAX ? 0 : best;
    }
};`
  },
  "container-water": {
    returnType: "int",
    params: [{ name: "height", type: "vector<int>&" }],
    signature: "int maxArea(vector<int>& height)",
    starterCode: `class Solution {
public:
    int maxArea(vector<int>& height) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int best = 0;
        while (left < right) {
            best = max(best, min(height[left], height[right]) * (right - left));
            if (height[left] < height[right]) ++left;
            else --right;
        }
        return best;
    }
};`
  },
  "three-sum": {
    returnType: "vector<vector<int>>",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "vector<vector<int>> threeSum(vector<int>& nums)",
    starterCode: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> ans;
        for (int i = 0; i + 2 < (int)nums.size(); ++i) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            if (nums[i] > 0) break;
            int left = i + 1, right = nums.size() - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    ans.push_back({nums[i], nums[left], nums[right]});
                    ++left;
                    --right;
                    while (left < right && nums[left] == nums[left - 1]) ++left;
                    while (left < right && nums[right] == nums[right + 1]) --right;
                } else if (sum < 0) {
                    ++left;
                } else {
                    --right;
                }
            }
        }
        return ans;
    }
};`
  },
  "two-sum": {
    returnType: "vector<int>",
    params: [
      { name: "nums", type: "vector<int>&" },
      { name: "target", type: "int" }
    ],
    signature: "vector<int> twoSum(vector<int>& nums, int target)",
    starterCode: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < (int)nums.size(); ++i) {
            int need = target - nums[i];
            if (seen.count(need)) return {seen[need], i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`
  },
  "valid-anagram": {
    returnType: "bool",
    params: [
      { name: "s", type: "string" },
      { name: "t", type: "string" }
    ],
    signature: "bool isAnagram(string s, string t)",
    starterCode: `class Solution {
public:
    bool isAnagram(string s, string t) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        vector<int> count(26, 0);
        for (char c : s) ++count[c - 'a'];
        for (char c : t) {
            if (--count[c - 'a'] < 0) return false;
        }
        return true;
    }
};`
  },
  "intersection": {
    returnType: "vector<int>",
    params: [
      { name: "nums1", type: "vector<int>&" },
      { name: "nums2", type: "vector<int>&" }
    ],
    signature: "vector<int> intersection(vector<int>& nums1, vector<int>& nums2)",
    starterCode: `class Solution {
public:
    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
        unordered_set<int> s(nums1.begin(), nums1.end());
        unordered_set<int> ans;
        for (int num : nums2) {
            if (s.count(num)) ans.insert(num);
        }
        return vector<int>(ans.begin(), ans.end());
    }
};`
  },
  "four-sum-count": {
    returnType: "int",
    params: [
      { name: "nums1", type: "vector<int>&" },
      { name: "nums2", type: "vector<int>&" },
      { name: "nums3", type: "vector<int>&" },
      { name: "nums4", type: "vector<int>&" }
    ],
    signature: "int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4)",
    starterCode: `class Solution {
public:
    int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4) {
        unordered_map<int, int> count;
        for (int a : nums1) {
            for (int b : nums2) ++count[a + b];
        }
        int ans = 0;
        for (int c : nums3) {
            for (int d : nums4) ans += count[-(c + d)];
        }
        return ans;
    }
};`
  },
  "group-anagrams": {
    returnType: "vector<vector<string>>",
    params: [{ name: "strs", type: "vector<string>&" }],
    signature: "vector<vector<string>> groupAnagrams(vector<string>& strs)",
    starterCode: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (string word : strs) {
            string key = word;
            sort(key.begin(), key.end());
            groups[key].push_back(word);
        }
        vector<vector<string>> ans;
        for (auto& [_, group] : groups) ans.push_back(group);
        return ans;
    }
};`
  },
  "longest-substring": {
    returnType: "int",
    params: [{ name: "s", type: "string" }],
    signature: "int lengthOfLongestSubstring(string s)",
    starterCode: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> last(256, -1);
        int left = 0, best = 0;
        for (int right = 0; right < (int)s.size(); ++right) {
            unsigned char ch = s[right];
            left = max(left, last[ch] + 1);
            last[ch] = right;
            best = max(best, right - left + 1);
        }
        return best;
    }
};`
  },
  "valid-palindrome": {
    returnType: "bool",
    params: [{ name: "s", type: "string" }],
    signature: "bool isPalindrome(string s)",
    starterCode: `class Solution {
public:
    bool isPalindrome(string s) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool isPalindrome(string s) {
        int left = 0, right = s.size() - 1;
        while (left < right) {
            while (left < right && !isalnum((unsigned char)s[left])) ++left;
            while (left < right && !isalnum((unsigned char)s[right])) --right;
            if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right])) return false;
            ++left;
            --right;
        }
        return true;
    }
};`
  },
  "str-str": {
    returnType: "int",
    params: [
      { name: "haystack", type: "string" },
      { name: "needle", type: "string" }
    ],
    signature: "int strStr(string haystack, string needle)",
    starterCode: `class Solution {
public:
    int strStr(string haystack, string needle) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int strStr(string haystack, string needle) {
        if (needle.empty()) return 0;
        vector<int> lps(needle.size(), 0);
        for (int i = 1, len = 0; i < (int)needle.size();) {
            if (needle[i] == needle[len]) lps[i++] = ++len;
            else if (len > 0) len = lps[len - 1];
            else ++i;
        }

        for (int i = 0, j = 0; i < (int)haystack.size();) {
            if (haystack[i] == needle[j]) {
                ++i;
                ++j;
                if (j == (int)needle.size()) return i - j;
            } else if (j > 0) {
                j = lps[j - 1];
            } else {
                ++i;
            }
        }
        return -1;
    }
};`
  },
  "reverse-words": {
    returnType: "string",
    params: [{ name: "s", type: "string" }],
    signature: "string reverseWords(string s)",
    starterCode: `class Solution {
public:
    string reverseWords(string s) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    string reverseWords(string s) {
        stringstream ss(s);
        string word;
        vector<string> words;
        while (ss >> word) words.push_back(word);
        reverse(words.begin(), words.end());
        string ans;
        for (int i = 0; i < (int)words.size(); ++i) {
            if (i) ans += ' ';
            ans += words[i];
        }
        return ans;
    }
};`
  },
  "valid-parentheses": {
    returnType: "bool",
    params: [{ name: "s", type: "string" }],
    signature: "bool isValid(string s)",
    starterCode: `class Solution {
public:
    bool isValid(string s) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool isValid(string s) {
        unordered_map<char, char> pairs = {{')', '('}, {']', '['}, {'}', '{'}};
        stack<char> st;
        for (char c : s) {
            if (!pairs.count(c)) st.push(c);
            else {
                if (st.empty() || st.top() != pairs[c]) return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`
  },
  "eval-rpn": {
    returnType: "int",
    params: [{ name: "tokens", type: "vector<string>&" }],
    signature: "int evalRPN(vector<string>& tokens)",
    starterCode: `class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<int> st;
        for (const string& token : tokens) {
            if (token != "+" && token != "-" && token != "*" && token != "/") {
                st.push(stoi(token));
                continue;
            }
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            if (token == "+") st.push(a + b);
            else if (token == "-") st.push(a - b);
            else if (token == "*") st.push(a * b);
            else st.push(a / b);
        }
        return st.top();
    }
};`
  },
  "sliding-window-max": {
    returnType: "vector<int>",
    params: [
      { name: "nums", type: "vector<int>&" },
      { name: "k", type: "int" }
    ],
    signature: "vector<int> maxSlidingWindow(vector<int>& nums, int k)",
    starterCode: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> q;
        vector<int> ans;
        for (int i = 0; i < (int)nums.size(); ++i) {
            while (!q.empty() && q.front() <= i - k) q.pop_front();
            while (!q.empty() && nums[q.back()] <= nums[i]) q.pop_back();
            q.push_back(i);
            if (i >= k - 1) ans.push_back(nums[q.front()]);
        }
        return ans;
    }
};`
  },
  "daily-temperatures": {
    returnType: "vector<int>",
    params: [{ name: "temperatures", type: "vector<int>&" }],
    signature: "vector<int> dailyTemperatures(vector<int>& temperatures)",
    starterCode: `class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> ans(temperatures.size(), 0);
        stack<int> st;
        for (int i = 0; i < (int)temperatures.size(); ++i) {
            while (!st.empty() && temperatures[i] > temperatures[st.top()]) {
                int prev = st.top();
                st.pop();
                ans[prev] = i - prev;
            }
            st.push(i);
        }
        return ans;
    }
};`
  },
  "reverse-list": {
    returnType: "ListNode*",
    params: [{ name: "head", type: "ListNode*" }],
    signature: "ListNode* reverseList(ListNode* head)",
    starterCode: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr) {
            ListNode* next = curr->next;
            curr->next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
};`
  },
  "remove-nth-from-end": {
    returnType: "ListNode*",
    params: [
      { name: "head", type: "ListNode*" },
      { name: "n", type: "int" }
    ],
    signature: "ListNode* removeNthFromEnd(ListNode* head, int n)",
    starterCode: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode* fast = &dummy;
        ListNode* slow = &dummy;
        for (int i = 0; i < n; ++i) fast = fast->next;
        while (fast->next) {
            fast = fast->next;
            slow = slow->next;
        }
        slow->next = slow->next->next;
        return dummy.next;
    }
};`
  },
  "swap-pairs": {
    returnType: "ListNode*",
    params: [{ name: "head", type: "ListNode*" }],
    signature: "ListNode* swapPairs(ListNode* head)",
    starterCode: `class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* prev = &dummy;
        while (prev->next && prev->next->next) {
            ListNode* a = prev->next;
            ListNode* b = a->next;
            a->next = b->next;
            b->next = a;
            prev->next = b;
            prev = a;
        }
        return dummy.next;
    }
};`
  },
  "max-depth": {
    returnType: "int",
    params: [{ name: "root", type: "TreeNode*" }],
    signature: "int maxDepth(TreeNode* root)",
    starterCode: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        return max(maxDepth(root->left), maxDepth(root->right)) + 1;
    }
};`
  },
  "level-order": {
    returnType: "vector<vector<int>>",
    params: [{ name: "root", type: "TreeNode*" }],
    signature: "vector<vector<int>> levelOrder(TreeNode* root)",
    starterCode: `class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        if (!root) return {};
        queue<TreeNode*> q;
        q.push(root);
        vector<vector<int>> ans;
        while (!q.empty()) {
            int size = q.size();
            vector<int> level;
            for (int i = 0; i < size; ++i) {
                TreeNode* node = q.front();
                q.pop();
                level.push_back(node->val);
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
            ans.push_back(level);
        }
        return ans;
    }
};`
  },
  "is-symmetric": {
    returnType: "bool",
    params: [{ name: "root", type: "TreeNode*" }],
    signature: "bool isSymmetric(TreeNode* root)",
    starterCode: `class Solution {
public:
    bool isSymmetric(TreeNode* root) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool mirror(TreeNode* a, TreeNode* b) {
        if (!a && !b) return true;
        if (!a || !b) return false;
        return a->val == b->val && mirror(a->left, b->right) && mirror(a->right, b->left);
    }

    bool isSymmetric(TreeNode* root) {
        return mirror(root, root);
    }
};`
  },
  "path-sum": {
    returnType: "bool",
    params: [
      { name: "root", type: "TreeNode*" },
      { name: "targetSum", type: "int" }
    ],
    signature: "bool hasPathSum(TreeNode* root, int targetSum)",
    starterCode: `class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (!root) return false;
        if (!root->left && !root->right) return root->val == targetSum;
        return hasPathSum(root->left, targetSum - root->val) ||
               hasPathSum(root->right, targetSum - root->val);
    }
};`
  },
  "permute": {
    returnType: "vector<vector<int>>",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "vector<vector<int>> permute(vector<int>& nums)",
    starterCode: `class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<int>> ans;
    vector<int> path;
    vector<int> used;

    void dfs(vector<int>& nums) {
        if (path.size() == nums.size()) {
            ans.push_back(path);
            return;
        }
        for (int i = 0; i < (int)nums.size(); ++i) {
            if (used[i]) continue;
            used[i] = 1;
            path.push_back(nums[i]);
            dfs(nums);
            path.pop_back();
            used[i] = 0;
        }
    }

    vector<vector<int>> permute(vector<int>& nums) {
        used.assign(nums.size(), 0);
        dfs(nums);
        return ans;
    }
};`
  },
  "subsets": {
    returnType: "vector<vector<int>>",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "vector<vector<int>> subsets(vector<int>& nums)",
    starterCode: `class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<int>> ans;
    vector<int> path;

    void dfs(vector<int>& nums, int start) {
        ans.push_back(path);
        for (int i = start; i < (int)nums.size(); ++i) {
            path.push_back(nums[i]);
            dfs(nums, i + 1);
            path.pop_back();
        }
    }

    vector<vector<int>> subsets(vector<int>& nums) {
        dfs(nums, 0);
        return ans;
    }
};`
  },
  "combination-sum": {
    returnType: "vector<vector<int>>",
    params: [
      { name: "candidates", type: "vector<int>&" },
      { name: "target", type: "int" }
    ],
    signature: "vector<vector<int>> combinationSum(vector<int>& candidates, int target)",
    starterCode: `class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<int>> ans;
    vector<int> path;

    void dfs(vector<int>& candidates, int start, int remain) {
        if (remain == 0) {
            ans.push_back(path);
            return;
        }
        for (int i = start; i < (int)candidates.size(); ++i) {
            if (candidates[i] > remain) break;
            path.push_back(candidates[i]);
            dfs(candidates, i, remain - candidates[i]);
            path.pop_back();
        }
    }

    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        dfs(candidates, 0, target);
        return ans;
    }
};`
  },
  "generate-parentheses": {
    returnType: "vector<string>",
    params: [{ name: "n", type: "int" }],
    signature: "vector<string> generateParenthesis(int n)",
    starterCode: `class Solution {
public:
    vector<string> generateParenthesis(int n) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<string> ans;

    void dfs(string path, int open, int close, int n) {
        if ((int)path.size() == n * 2) {
            ans.push_back(path);
            return;
        }
        if (open < n) dfs(path + "(", open + 1, close, n);
        if (close < open) dfs(path + ")", open, close + 1, n);
    }

    vector<string> generateParenthesis(int n) {
        dfs("", 0, 0, n);
        return ans;
    }
};`
  },
  "can-jump": {
    returnType: "bool",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "bool canJump(vector<int>& nums)",
    starterCode: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int farthest = 0;
        for (int i = 0; i < (int)nums.size(); ++i) {
            if (i > farthest) return false;
            farthest = max(farthest, i + nums[i]);
            if (farthest >= (int)nums.size() - 1) return true;
        }
        return true;
    }
};`
  },
  "max-profit-ii": {
    returnType: "int",
    params: [{ name: "prices", type: "vector<int>&" }],
    signature: "int maxProfit(vector<int>& prices)",
    starterCode: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int profit = 0;
        for (int i = 1; i < (int)prices.size(); ++i) {
            if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
        }
        return profit;
    }
};`
  },
  "merge-intervals": {
    returnType: "vector<vector<int>>",
    params: [{ name: "intervals", type: "vector<vector<int>>&" }],
    signature: "vector<vector<int>> merge(vector<vector<int>>& intervals)",
    starterCode: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> ans;
        for (auto& interval : intervals) {
            if (ans.empty() || interval[0] > ans.back()[1]) ans.push_back(interval);
            else ans.back()[1] = max(ans.back()[1], interval[1]);
        }
        return ans;
    }
};`
  },
  "erase-overlap-intervals": {
    returnType: "int",
    params: [{ name: "intervals", type: "vector<vector<int>>&" }],
    signature: "int eraseOverlapIntervals(vector<vector<int>>& intervals)",
    starterCode: `class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        if (intervals.empty()) return 0;
        sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
            return a[1] < b[1];
        });
        int keep = 1;
        int end = intervals[0][1];
        for (int i = 1; i < (int)intervals.size(); ++i) {
            if (intervals[i][0] >= end) {
                ++keep;
                end = intervals[i][1];
            }
        }
        return intervals.size() - keep;
    }
};`
  },
  "climb-stairs": {
    returnType: "int",
    params: [{ name: "n", type: "int" }],
    signature: "int climbStairs(int n)",
    starterCode: `class Solution {
public:
    int climbStairs(int n) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; ++i) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};`
  },
  rob: {
    returnType: "int",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "int rob(vector<int>& nums)",
    starterCode: `class Solution {
public:
    int rob(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int rob(vector<int>& nums) {
        int prev2 = 0, prev1 = 0;
        for (int money : nums) {
            int curr = max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};`
  },
  "unique-paths": {
    returnType: "int",
    params: [
      { name: "m", type: "int" },
      { name: "n", type: "int" }
    ],
    signature: "int uniquePaths(int m, int n)",
    starterCode: `class Solution {
public:
    int uniquePaths(int m, int n) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<int> dp(n, 1);
        for (int r = 1; r < m; ++r) {
            for (int c = 1; c < n; ++c) dp[c] += dp[c - 1];
        }
        return dp[n - 1];
    }
};`
  },
  "coin-change": {
    returnType: "int",
    params: [
      { name: "coins", type: "vector<int>&" },
      { name: "amount", type: "int" }
    ],
    signature: "int coinChange(vector<int>& coins, int amount)",
    starterCode: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        for (int x = 1; x <= amount; ++x) {
            for (int coin : coins) {
                if (x >= coin) dp[x] = min(dp[x], dp[x - coin] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`
  },
  "word-break": {
    returnType: "bool",
    params: [
      { name: "s", type: "string" },
      { name: "wordDict", type: "vector<string>&" }
    ],
    signature: "bool wordBreak(string s, vector<string>& wordDict)",
    starterCode: `class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> words(wordDict.begin(), wordDict.end());
        vector<bool> dp(s.size() + 1, false);
        dp[0] = true;
        for (int i = 1; i <= (int)s.size(); ++i) {
            for (int j = 0; j < i; ++j) {
                if (dp[j] && words.count(s.substr(j, i - j))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[s.size()];
    }
};`
  },
  "length-of-lis": {
    returnType: "int",
    params: [{ name: "nums", type: "vector<int>&" }],
    signature: "int lengthOfLIS(vector<int>& nums)",
    starterCode: `class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tails;
        for (int num : nums) {
            auto it = lower_bound(tails.begin(), tails.end(), num);
            if (it == tails.end()) tails.push_back(num);
            else *it = num;
        }
        return tails.size();
    }
};`
  },
  "num-islands": {
    returnType: "int",
    params: [{ name: "grid", type: "vector<vector<char>>&" }],
    signature: "int numIslands(vector<vector<char>>& grid)",
    starterCode: `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int rows = 0, cols = 0;

    void dfs(vector<vector<char>>& grid, int r, int c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') return;
        grid[r][c] = '0';
        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }

    int numIslands(vector<vector<char>>& grid) {
        rows = grid.size();
        cols = rows ? grid[0].size() : 0;
        int count = 0;
        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (grid[r][c] == '1') {
                    ++count;
                    dfs(grid, r, c);
                }
            }
        }
        return count;
    }
};`
  },
  "flood-fill": {
    returnType: "vector<vector<int>>",
    params: [
      { name: "image", type: "vector<vector<int>>&" },
      { name: "sr", type: "int" },
      { name: "sc", type: "int" },
      { name: "color", type: "int" }
    ],
    signature: "vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color)",
    starterCode: `class Solution {
public:
    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int rows = 0, cols = 0, oldColor = 0, nextColor = 0;

    void dfs(vector<vector<int>>& image, int r, int c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || image[r][c] != oldColor) return;
        image[r][c] = nextColor;
        dfs(image, r + 1, c);
        dfs(image, r - 1, c);
        dfs(image, r, c + 1);
        dfs(image, r, c - 1);
    }

    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {
        oldColor = image[sr][sc];
        if (oldColor == color) return image;
        nextColor = color;
        rows = image.size();
        cols = image[0].size();
        dfs(image, sr, sc);
        return image;
    }
};`
  },
  "oranges-rotting": {
    returnType: "int",
    params: [{ name: "grid", type: "vector<vector<int>>&" }],
    signature: "int orangesRotting(vector<vector<int>>& grid)",
    starterCode: `class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        queue<pair<int, int>> q;
        int fresh = 0;
        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (grid[r][c] == 2) q.push({r, c});
                if (grid[r][c] == 1) ++fresh;
            }
        }

        int minutes = 0;
        vector<int> dr = {1, -1, 0, 0};
        vector<int> dc = {0, 0, 1, -1};
        while (!q.empty() && fresh > 0) {
            int size = q.size();
            while (size--) {
                auto [r, c] = q.front();
                q.pop();
                for (int i = 0; i < 4; ++i) {
                    int nr = r + dr[i], nc = c + dc[i];
                    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] != 1) continue;
                    grid[nr][nc] = 2;
                    --fresh;
                    q.push({nr, nc});
                }
            }
            ++minutes;
        }
        return fresh == 0 ? minutes : -1;
    }
};`
  },
  "course-schedule": {
    returnType: "bool",
    params: [
      { name: "numCourses", type: "int" },
      { name: "prerequisites", type: "vector<vector<int>>&" }
    ],
    signature: "bool canFinish(int numCourses, vector<vector<int>>& prerequisites)",
    starterCode: `class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> graph(numCourses);
        vector<int> indegree(numCourses, 0);
        for (auto& edge : prerequisites) {
            graph[edge[1]].push_back(edge[0]);
            ++indegree[edge[0]];
        }

        queue<int> q;
        for (int i = 0; i < numCourses; ++i) {
            if (indegree[i] == 0) q.push(i);
        }

        int learned = 0;
        while (!q.empty()) {
            int node = q.front();
            q.pop();
            ++learned;
            for (int next : graph[node]) {
                if (--indegree[next] == 0) q.push(next);
            }
        }
        return learned == numCourses;
    }
};`
  },
  "kth-largest": {
    returnType: "int",
    params: [
      { name: "nums", type: "vector<int>&" },
      { name: "k", type: "int" }
    ],
    signature: "int findKthLargest(vector<int>& nums, int k)",
    starterCode: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        nth_element(nums.begin(), nums.end() - k, nums.end());
        return nums[nums.size() - k];
    }
};`
  },
  "top-k-frequent": {
    returnType: "vector<int>",
    params: [
      { name: "nums", type: "vector<int>&" },
      { name: "k", type: "int" }
    ],
    signature: "vector<int> topKFrequent(vector<int>& nums, int k)",
    starterCode: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        // 在这里实现
    }
};`,
    solutionCode: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;
        for (int num : nums) ++count[num];
        vector<pair<int, int>> items(count.begin(), count.end());
        sort(items.begin(), items.end(), [](const auto& a, const auto& b) {
            return a.second > b.second;
        });
        vector<int> ans;
        for (int i = 0; i < k; ++i) ans.push_back(items[i].first);
        return ans;
    }
};`
  }
};
