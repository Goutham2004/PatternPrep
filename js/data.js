// patternprep — seed data
// Keep this file separate from user data. Merge logic in storage.js.

window.DATA = (() => {

const GROUPS = [
  { id: 'arrays-strings',          name: 'Arrays & Strings',          icon: '[]' },
  { id: 'recursion-backtracking',  name: 'Recursion & Backtracking',   icon: '↩' },
  { id: 'linked-list',             name: 'Linked List',                icon: '→' },
  { id: 'stacks-queues',           name: 'Stacks & Queues',            icon: '⊞' },
  { id: 'binary-trees',            name: 'Binary Trees',               icon: '⑂' },
  { id: 'bst',                     name: 'BST',                        icon: '⑂' },
  { id: 'heaps',                   name: 'Heaps',                      icon: '△' },
  { id: 'tries',                   name: 'Tries',                      icon: 'T' },
  { id: 'graphs',                  name: 'Graphs',                     icon: '◎' },
  { id: 'dynamic-programming',     name: 'Dynamic Programming',        icon: 'DP' },
  { id: 'greedy',                  name: 'Greedy',                     icon: '✦' },
  { id: 'math-bits-misc',          name: 'Math, Bits & Misc',          icon: '&' },
];

const SUBGROUPS = [
  // Arrays & Strings
  { id: 'sliding-window',           groupId: 'arrays-strings',         name: 'Sliding Window' },
  { id: 'binary-search',            groupId: 'arrays-strings',         name: 'Binary Search' },
  { id: 'prefix-sum-hashmap',       groupId: 'arrays-strings',         name: 'Prefix Sum & HashMap' },
  { id: 'two-pointers-opposite',    groupId: 'arrays-strings',         name: 'Two Pointers · Opposite Ends' },
  { id: 'two-pointers-partitioning',groupId: 'arrays-strings',         name: 'Two Pointers · Partitioning' },
  { id: 'two-pointers-merging',     groupId: 'arrays-strings',         name: 'Two Pointers · Merging' },
  { id: 'kadane-subarrays',         groupId: 'arrays-strings',         name: 'Kadane & Subarrays' },
  { id: 'arrays-greedy',            groupId: 'arrays-strings',         name: 'Greedy' },
  { id: 'array-manipulation',       groupId: 'arrays-strings',         name: 'Array Manipulation' },
  { id: 'intervals',                groupId: 'arrays-strings',         name: 'Intervals' },
  { id: 'divide-and-conquer',       groupId: 'arrays-strings',         name: 'Divide & Conquer' },
  { id: 'monotonic-stack-deque',    groupId: 'arrays-strings',         name: 'Monotonic Stack & Deque' },
  { id: 'matrix-traversal',         groupId: 'arrays-strings',         name: 'Matrix Traversal' },
  { id: 'math-bit-manipulation',    groupId: 'arrays-strings',         name: 'Math & Bit Manipulation' },
  { id: 'string-matching',          groupId: 'arrays-strings',         name: 'String Matching' },
  // Recursion & Backtracking
  { id: 'subsets-combinations',     groupId: 'recursion-backtracking', name: 'Subsets & Combinations' },
  { id: 'partitioning-backtrack',   groupId: 'recursion-backtracking', name: 'Partitioning' },
  { id: 'board-grid-backtracking',  groupId: 'recursion-backtracking', name: 'Board/Grid Backtracking' },
  { id: 'merge-sort-divide',        groupId: 'recursion-backtracking', name: 'Merge Sort & Divide' },
  // Linked List
  { id: 'fast-slow-pointers',       groupId: 'linked-list',            name: 'Fast & Slow Pointers' },
  { id: 'reversal-rotation',        groupId: 'linked-list',            name: 'Reversal & Rotation' },
  { id: 'll-merge-arithmetic',      groupId: 'linked-list',            name: 'Merge & Arithmetic' },
  { id: 'll-cloning',               groupId: 'linked-list',            name: 'Cloning' },
  // Stacks & Queues
  { id: 'stack-queue-design',       groupId: 'stacks-queues',          name: 'Stack/Queue Design' },
  { id: 'sq-monotonic-stack',       groupId: 'stacks-queues',          name: 'Monotonic Stack' },
  { id: 'queue-simulation',         groupId: 'stacks-queues',          name: 'Queue Simulation' },
  { id: 'sq-applications',          groupId: 'stacks-queues',          name: 'Applications' },
  // Binary Trees
  { id: 'bt-traversals',            groupId: 'binary-trees',           name: 'Traversals' },
  { id: 'bt-properties',            groupId: 'binary-trees',           name: 'Tree Properties' },
  { id: 'bt-views',                 groupId: 'binary-trees',           name: 'Views' },
  { id: 'bt-ancestors-paths',       groupId: 'binary-trees',           name: 'Ancestors & Paths' },
  { id: 'bt-construction',          groupId: 'binary-trees',           name: 'Construction & Transformation' },
  // BST
  { id: 'bst-search-validate',      groupId: 'bst',                    name: 'Search & Validate' },
  { id: 'bst-construction',         groupId: 'bst',                    name: 'Construction' },
  { id: 'bst-iterators',            groupId: 'bst',                    name: 'Iterators & Flattening' },
  { id: 'bst-advanced',             groupId: 'bst',                    name: 'Advanced' },
  // Heaps
  { id: 'heap-basics',              groupId: 'heaps',                  name: 'Heap Basics' },
  { id: 'top-k',                    groupId: 'heaps',                  name: 'Top-K' },
  { id: 'k-way-merge',              groupId: 'heaps',                  name: 'K-way Merge' },
  { id: 'two-heaps',                groupId: 'heaps',                  name: 'Two Heaps' },
  // Tries
  { id: 'trie-basics',              groupId: 'tries',                  name: 'Trie Basics' },
  { id: 'prefix-applications',      groupId: 'tries',                  name: 'Prefix Applications' },
  // Graphs
  { id: 'graph-traversals',         groupId: 'graphs',                 name: 'Traversals' },
  { id: 'cycle-detection',          groupId: 'graphs',                 name: 'Cycle Detection' },
  { id: 'topological-sort',         groupId: 'graphs',                 name: 'Topological Sort' },
  { id: 'shortest-path',            groupId: 'graphs',                 name: 'Shortest Path' },
  { id: 'graphs-grid-bfs',          groupId: 'graphs',                 name: 'Grid BFS' },
  { id: 'mst-union-find',           groupId: 'graphs',                 name: 'MST & Union-Find' },
  { id: 'bipartite',                groupId: 'graphs',                 name: 'Bipartite' },
  { id: 'scc-bridges',              groupId: 'graphs',                 name: 'SCC & Bridges' },
  // Dynamic Programming
  { id: 'knapsack-family',          groupId: 'dynamic-programming',    name: 'Knapsack Family' },
  { id: 'dp-stocks',                groupId: 'dynamic-programming',    name: 'Stocks' },
  { id: 'strings-subsequences',     groupId: 'dynamic-programming',    name: 'Strings & Subsequences' },
  { id: 'catalan-counting',         groupId: 'dynamic-programming',    name: 'Catalan & Counting' },
  { id: 'dp-partition',             groupId: 'dynamic-programming',    name: 'Partition DP' },
  // Greedy
  { id: 'coins-assignment',         groupId: 'greedy',                 name: 'Coins & Assignment' },
  { id: 'scheduling',               groupId: 'greedy',                 name: 'Scheduling' },
  // Math, Bits & Misc
  { id: 'bits-misc',                groupId: 'math-bits-misc',         name: 'Bits & Misc' },
];

// helper: build a placeholder content block
function ph(title) {
  return {
    description: 'Statement coming soon. Click "Open on LeetCode" to view the original problem.',
    examples: [],
    constraints: [],
    hints: ['Try to think about the brute-force approach first, then optimise.'],
    leetcodeSlug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    gfgSlug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  };
}

const PROBLEMS = [
  // ─── GROUP 1 · ARRAYS & STRINGS ──────────────────────────────────────────

  // Sliding Window
  {
    id: 'longest-substring-without-repeating-characters',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    subgroups: ['sliding-window'],
    content: {
      description: 'Given a string, find the length of the longest contiguous substring that contains no repeated characters. Each character in the window must be unique.',
      examples: [
        { input: 's = "abcabcbb"', output: '3', explanation: 'The window "abc" has length 3 and no repeats.' },
        { input: 's = "bbbbb"', output: '1', explanation: 'All characters are the same, so the best window is a single "b".' },
      ],
      constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols, and spaces.'],
      hints: [
        'Use a sliding window with two pointers. Expand the right pointer and shrink the left when you see a duplicate.',
        'A hash set or hash map can track which characters are in the current window.',
      ],
      leetcodeSlug: 'longest-substring-without-repeating-characters',
      gfgSlug: 'length-of-the-longest-substring',
    },
  },
  {
    id: 'minimum-window-substring',
    title: 'Minimum Window Substring',
    difficulty: 'Hard',
    subgroups: ['sliding-window'],
    content: {
      description: 'Given strings s and t, return the smallest window (contiguous substring) of s that contains every character from t (including duplicates). If no such window exists, return an empty string.',
      examples: [
        { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: '"BANC" is the shortest window containing A, B, and C.' },
        { input: 's = "a", t = "aa"', output: '""', explanation: 't needs two "a"s but s only has one.' },
      ],
      constraints: ['1 <= s.length, t.length <= 10^5', 's and t consist of uppercase and lowercase English letters.'],
      hints: [
        'Use a frequency map for t. Expand right until all characters are covered, then shrink left.',
        'Track a "formed" counter — increment it when a character in the window reaches its required frequency.',
      ],
      leetcodeSlug: 'minimum-window-substring',
      gfgSlug: 'smallest-window-in-a-string-containing-all-the-characters-of-another-string',
    },
  },
  {
    id: 'permutation-in-string',
    title: 'Permutation in String',
    difficulty: 'Medium',
    subgroups: ['sliding-window'],
    content: {
      description: 'Given two strings s1 and s2, return true if any permutation of s1 exists as a contiguous substring inside s2.',
      examples: [
        { input: 's1 = "ab", s2 = "eidbaooo"', output: 'true', explanation: '"ba" is a permutation of "ab" and appears in s2.' },
        { input: 's1 = "ab", s2 = "eidboaoo"', output: 'false', explanation: 'No permutation of "ab" appears as a contiguous block in s2.' },
      ],
      constraints: ['1 <= s1.length, s2.length <= 10^4', 's1 and s2 consist of lowercase English letters.'],
      hints: [
        'A fixed-size sliding window of length len(s1) works. Compare character frequency maps.',
        'Instead of rebuilding the map each step, update it by removing the leftmost character and adding the new rightmost character.',
      ],
      leetcodeSlug: 'permutation-in-string',
      gfgSlug: 'check-if-string-is-a-rotated-version-of-another',
    },
  },
  {
    id: 'sliding-window-maximum',
    title: 'Sliding Window Maximum',
    difficulty: 'Hard',
    subgroups: ['sliding-window'],
    content: {
      description: 'Given an integer array and a window size k, return an array of the maximum value in each window as it slides from left to right.',
      examples: [
        { input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]', explanation: 'Windows are [1,3,-1],[3,-1,-3],[-1,-3,5],[-3,5,3],[5,3,6],[3,6,7] with maxes 3,3,5,5,6,7.' },
        { input: 'nums = [1], k = 1', output: '[1]', explanation: 'Single element window.' },
      ],
      constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4', '1 <= k <= nums.length'],
      hints: [
        'A monotonic deque (decreasing) lets you fetch the window maximum in O(1).',
        'Remove indices from the front when they fall out of the window; remove from the back when they are smaller than the new element.',
      ],
      leetcodeSlug: 'sliding-window-maximum',
      gfgSlug: 'maximum-of-all-subarrays-of-size-k',
    },
  },
  {
    id: 'find-all-anagrams-in-a-string',
    title: 'Find All Anagrams in a String',
    difficulty: 'Medium',
    subgroups: ['sliding-window'],
    content: {
      description: 'Given strings s and p, return the starting indices of all substrings of s that are anagrams of p.',
      examples: [
        { input: 's = "cbaebabacd", p = "abc"', output: '[0, 6]', explanation: '"cba" at index 0 and "bac" at index 6 are both anagrams of "abc".' },
        { input: 's = "abab", p = "ab"', output: '[0, 1, 2]', explanation: '"ab","ba","ab" are all anagrams.' },
      ],
      constraints: ['1 <= s.length, p.length <= 3 * 10^4', 's and p consist of lowercase English letters.'],
      hints: [
        'Fixed-size window of len(p). Maintain a frequency count of characters in the window.',
        'Use a "matches" counter tracking how many characters have the correct frequency.',
      ],
      leetcodeSlug: 'find-all-anagrams-in-a-string',
      gfgSlug: 'anagram-substring-search-or-search-for-all-permutations',
    },
  },
  {
    id: 'maximum-sum-subarray-of-size-k',
    title: 'Maximum Sum Subarray of Size K',
    difficulty: 'Medium',
    subgroups: ['sliding-window'],
    content: {
      description: 'Given an array of integers and a positive integer k, find the maximum sum of any contiguous subarray of exactly k elements.',
      examples: [
        { input: 'arr = [2,1,5,1,3,2], k = 3', output: '9', explanation: 'Subarray [5,1,3] gives the maximum sum 9.' },
        { input: 'arr = [2,3,4,1,5], k = 2', output: '7', explanation: '[3,4] sums to 7.' },
      ],
      constraints: ['1 <= arr.length <= 10^5', '1 <= k <= arr.length'],
      hints: [
        'Compute the sum of the first k elements, then slide the window by subtracting the leftmost and adding the new right element.',
      ],
      leetcodeSlug: 'maximum-sum-of-distinct-subarrays-with-length-k',
      gfgSlug: 'max-sum-subarray-of-size-k',
    },
  },

  // Binary Search
  { id: 'peak-index-in-a-mountain-array', title: 'Peak Index in a Mountain Array', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Peak Index in a Mountain Array') },
  { id: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', subgroups: ['binary-search'], content: {
      description: 'An ascending-sorted array was rotated at an unknown pivot. Given the rotated array and a target value, return its index, or -1 if not found. You must achieve O(log n) time.',
      examples: [
        { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4', explanation: '0 is at index 4 after the rotation.' },
        { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1', explanation: '3 does not exist in the array.' },
      ],
      constraints: ['1 <= nums.length <= 5000', 'All values are unique.', '-10^4 <= nums[i], target <= 10^4'],
      hints: [
        'In binary search, one half is always sorted. Determine which half and check if target lies within it.',
        'Compare nums[mid] with nums[lo] to decide which side is sorted.',
      ],
      leetcodeSlug: 'search-in-rotated-sorted-array',
      gfgSlug: 'search-an-element-in-a-rotated-sorted-array',
    },
  },
  { id: 'find-minimum-in-rotated-sorted-array', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Find Minimum in Rotated Sorted Array') },
  { id: 'single-element-in-a-sorted-array', title: 'Single Element in a Sorted Array', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Single Element in a Sorted Array') },
  { id: 'find-first-and-last-position-of-element-in-sorted-array', title: 'Find First and Last Position of Element in Sorted Array', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Find First and Last Position of Element in Sorted Array') },
  { id: 'aggressive-cows', title: 'Aggressive Cows', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Aggressive Cows') },
  { id: 'allocate-minimum-number-of-pages', title: 'Allocate Minimum Number of Pages', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Allocate Minimum Number of Pages') },
  { id: 'painters-partition', title: "Painter's Partition", difficulty: 'Medium', subgroups: ['binary-search'], content: ph("Painter's Partition") },
  { id: 'median-of-two-sorted-arrays', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', subgroups: ['binary-search'], content: ph('Median of Two Sorted Arrays') },
  { id: 'search-a-2d-matrix', title: 'Search a 2D Matrix', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Search a 2D Matrix') },
  { id: 'search-a-2d-matrix-ii', title: 'Search a 2D Matrix II', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Search a 2D Matrix II') },
  { id: 'koko-eating-bananas', title: 'Koko Eating Bananas', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Koko Eating Bananas') },
  { id: 'time-based-key-value-store', title: 'Time Based Key-Value Store', difficulty: 'Medium', subgroups: ['binary-search'], content: ph('Time Based Key-Value Store') },

  // Prefix Sum & HashMap
  { id: 'subarray-sum-equals-k', title: 'Subarray Sum Equals K', difficulty: 'Medium', subgroups: ['prefix-sum-hashmap'], content: {
      description: 'Given an integer array and an integer k, return the total number of contiguous subarrays whose sum equals k.',
      examples: [
        { input: 'nums = [1,1,1], k = 2', output: '2', explanation: 'Subarrays [1,1] starting at index 0 and index 1 both sum to 2.' },
        { input: 'nums = [1,2,3], k = 3', output: '2', explanation: '[1,2] and [3] both sum to 3.' },
      ],
      constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000', '-10^7 <= k <= 10^7'],
      hints: [
        'Use a prefix sum. If prefixSum[j] - prefixSum[i] = k, the subarray [i+1..j] sums to k.',
        'Store prefix sums in a hash map to find the count in O(1) per step.',
      ],
      leetcodeSlug: 'subarray-sum-equals-k',
      gfgSlug: 'subarray-sum-equals-k',
    },
  },
  { id: 'product-of-array-except-self', title: 'Product of Array Except Self', difficulty: 'Medium', subgroups: ['prefix-sum-hashmap'], content: ph('Product of Array Except Self') },
  { id: 'majority-element', title: 'Majority Element', difficulty: 'Easy', subgroups: ['prefix-sum-hashmap'], content: ph('Majority Element') },
  { id: 'repeat-and-missing-number', title: 'Repeat and Missing Number', difficulty: 'Medium', subgroups: ['prefix-sum-hashmap'], content: ph('Repeat and Missing Number') },
  { id: 'single-number', title: 'Single Number', difficulty: 'Easy', subgroups: ['prefix-sum-hashmap'], content: ph('Single Number') },
  { id: 'valid-anagram', title: 'Valid Anagram', difficulty: 'Easy', subgroups: ['prefix-sum-hashmap'], content: ph('Valid Anagram') },
  { id: 'group-anagrams', title: 'Group Anagrams', difficulty: 'Medium', subgroups: ['prefix-sum-hashmap'], content: ph('Group Anagrams') },
  { id: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence', difficulty: 'Medium', subgroups: ['prefix-sum-hashmap'], content: ph('Longest Consecutive Sequence') },
  { id: 'find-duplicate-number', title: 'Find Duplicate Number', difficulty: 'Medium', subgroups: ['prefix-sum-hashmap'], content: ph('Find Duplicate Number') },

  // Two Pointers – Opposite Ends
  { id: 'two-sum-ii-input-array-is-sorted', title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium', subgroups: ['two-pointers-opposite'], content: ph('Two Sum II Input Array Is Sorted') },
  { id: 'valid-palindrome', title: 'Valid Palindrome', difficulty: 'Easy', subgroups: ['two-pointers-opposite'], content: ph('Valid Palindrome') },
  { id: 'reverse-string', title: 'Reverse String', difficulty: 'Easy', subgroups: ['two-pointers-opposite'], content: ph('Reverse String') },
  { id: 'container-with-most-water', title: 'Container With Most Water', difficulty: 'Medium', subgroups: ['two-pointers-opposite'], content: ph('Container With Most Water') },
  { id: 'three-sum', title: '3Sum', difficulty: 'Medium', subgroups: ['two-pointers-opposite'], content: ph('3Sum') },
  { id: 'four-sum', title: '4Sum', difficulty: 'Medium', subgroups: ['two-pointers-opposite'], content: ph('4Sum') },
  { id: 'trapping-rain-water', title: 'Trapping Rain Water', difficulty: 'Hard', subgroups: ['two-pointers-opposite'], content: ph('Trapping Rain Water') },

  // Two Pointers – Partitioning
  { id: 'sort-colors', title: 'Sort Colors', difficulty: 'Medium', subgroups: ['two-pointers-partitioning'], content: ph('Sort Colors') },
  { id: 'move-zeroes', title: 'Move Zeroes', difficulty: 'Easy', subgroups: ['two-pointers-partitioning'], content: ph('Move Zeroes') },
  { id: 'remove-duplicates-from-sorted-array', title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy', subgroups: ['two-pointers-partitioning'], content: ph('Remove Duplicates from Sorted Array') },

  // Two Pointers – Merging
  { id: 'merge-two-sorted-arrays-without-extra-space', title: 'Merge Two Sorted Arrays Without Extra Space', difficulty: 'Medium', subgroups: ['two-pointers-merging'], content: ph('Merge Two Sorted Arrays Without Extra Space') },
  { id: 'squares-of-a-sorted-array', title: 'Squares of a Sorted Array', difficulty: 'Easy', subgroups: ['two-pointers-merging'], content: ph('Squares of a Sorted Array') },

  // Kadane & Subarrays  (maximum-product-subarray is ALIAS)
  { id: 'maximum-subarray', title: 'Maximum Subarray', difficulty: 'Medium', subgroups: ['kadane-subarrays'], content: {
      description: "Find the contiguous subarray within an integer array that has the largest sum, and return that sum. The array contains at least one number.",
      examples: [
        { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: '[4,-1,2,1] has the largest sum = 6.' },
        { input: 'nums = [5,4,-1,7,8]', output: '23', explanation: 'The whole array sums to 23.' },
      ],
      constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
      hints: [
        "Kadane's algorithm: at each index decide whether to extend the current subarray or start fresh.",
        'currentMax = max(nums[i], currentMax + nums[i]). Track a global maximum throughout.',
      ],
      leetcodeSlug: 'maximum-subarray',
      gfgSlug: 'largest-sum-contiguous-subarray',
    },
  },
  { id: 'maximum-product-subarray', title: 'Maximum Product Subarray', difficulty: 'Medium', subgroups: ['kadane-subarrays', 'dp-partition'], content: {
      description: 'Given an integer array, find the contiguous subarray that has the largest product and return that product. Negative numbers can flip the sign, so track both max and min running products.',
      examples: [
        { input: 'nums = [2,3,-2,4]', output: '6', explanation: '[2,3] gives the maximum product 6.' },
        { input: 'nums = [-2,0,-1]', output: '0', explanation: 'The result cannot be 2 because [-2,-1] is not contiguous past 0.' },
      ],
      constraints: ['1 <= nums.length <= 2 * 10^4', '-10 <= nums[i] <= 10'],
      hints: [
        'Keep track of both the current maximum and current minimum product — a negative minimum can become a maximum after multiplying by a negative.',
        'Reset both trackers to nums[i] when nums[i] alone beats the extended product.',
      ],
      leetcodeSlug: 'maximum-product-subarray',
      gfgSlug: 'maximum-product-subarray3604',
    },
  },
  { id: 'maximum-sum-circular-subarray', title: 'Maximum Sum Circular Subarray', difficulty: 'Medium', subgroups: ['kadane-subarrays'], content: ph('Maximum Sum Circular Subarray') },

  // Greedy (arrays group)
  { id: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', subgroups: ['arrays-greedy', 'dp-stocks'], content: {
      description: 'You are given an array where prices[i] is the price of a stock on day i. You may complete at most one transaction (buy once, sell once). Return the maximum profit. If no profit is possible, return 0.',
      examples: [
        { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price=1), sell on day 5 (price=6). Profit = 6-1 = 5.' },
        { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'Prices only decrease; no profitable transaction exists.' },
      ],
      constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
      hints: [
        'Track the minimum price seen so far as you iterate. The profit at each step is prices[i] - minSoFar.',
        'No need for a nested loop — a single pass is sufficient.',
      ],
      leetcodeSlug: 'best-time-to-buy-and-sell-stock',
      gfgSlug: 'stock-buy-and-sell',
    },
  },

  // Array Manipulation
  { id: 'rotate-array', title: 'Rotate Array', difficulty: 'Medium', subgroups: ['array-manipulation'], content: ph('Rotate Array') },
  { id: 'next-permutation', title: 'Next Permutation', difficulty: 'Medium', subgroups: ['array-manipulation'], content: ph('Next Permutation') },
  { id: 'first-missing-positive', title: 'First Missing Positive', difficulty: 'Hard', subgroups: ['array-manipulation'], content: ph('First Missing Positive') },

  // Intervals
  { id: 'merge-intervals', title: 'Merge Intervals', difficulty: 'Medium', subgroups: ['intervals'], content: ph('Merge Intervals') },
  { id: 'insert-interval', title: 'Insert Interval', difficulty: 'Medium', subgroups: ['intervals'], content: ph('Insert Interval') },
  { id: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', difficulty: 'Medium', subgroups: ['intervals'], content: ph('Non-overlapping Intervals') },
  { id: 'meeting-rooms-ii', title: 'Meeting Rooms II', difficulty: 'Medium', subgroups: ['intervals'], content: ph('Meeting Rooms II') },

  // Divide & Conquer
  { id: 'count-inversions', title: 'Count Inversions', difficulty: 'Medium', subgroups: ['divide-and-conquer'], content: ph('Count Inversions') },
  { id: 'reverse-pairs', title: 'Reverse Pairs', difficulty: 'Hard', subgroups: ['divide-and-conquer'], content: ph('Reverse Pairs') },

  // Monotonic Stack & Deque  (ALIAS: also in sq-monotonic-stack)
  { id: 'largest-rectangle-in-histogram', title: 'Largest Rectangle in Histogram', difficulty: 'Hard', subgroups: ['monotonic-stack-deque', 'sq-monotonic-stack'], content: {
      description: 'Given an array of non-negative integers representing the heights of bars in a histogram (each bar width = 1), find the area of the largest rectangle that fits entirely within the histogram.',
      examples: [
        { input: 'heights = [2,1,5,6,2,3]', output: '10', explanation: 'The largest rectangle spans bars at indices 2 and 3 (height 5, width 2) = area 10.' },
        { input: 'heights = [2,4]', output: '4', explanation: 'Single bar of height 4 gives area 4.' },
      ],
      constraints: ['1 <= heights.length <= 10^5', '0 <= heights[i] <= 10^4'],
      hints: [
        'For each bar, the largest rectangle using that bar as the shortest bar extends left and right until a shorter bar is found.',
        'A monotonic stack stores indices of increasing heights. Pop when you find a smaller bar and compute the area.',
      ],
      leetcodeSlug: 'largest-rectangle-in-histogram',
      gfgSlug: 'maximum-rectangular-area-in-a-histogram-14',
    },
  },

  // Matrix Traversal
  { id: 'set-matrix-zeroes', title: 'Set Matrix Zeroes', difficulty: 'Medium', subgroups: ['matrix-traversal'], content: ph('Set Matrix Zeroes') },
  { id: 'spiral-matrix', title: 'Spiral Matrix', difficulty: 'Medium', subgroups: ['matrix-traversal'], content: ph('Spiral Matrix') },

  // Math & Bit Manipulation
  { id: 'pow-x-n', title: 'Pow(x, n)', difficulty: 'Medium', subgroups: ['math-bit-manipulation'], content: ph('Pow(x, n)') },

  // String Matching  (longest-common-prefix ALIAS)
  { id: 'string-compression', title: 'String Compression', difficulty: 'Medium', subgroups: ['string-matching'], content: ph('String Compression') },
  { id: 'remove-all-occurrences-of-a-substring', title: 'Remove All Occurrences of a Substring', difficulty: 'Medium', subgroups: ['string-matching'], content: ph('Remove All Occurrences of a Substring') },
  { id: 'reverse-words-in-a-string', title: 'Reverse Words in a String', difficulty: 'Medium', subgroups: ['string-matching'], content: ph('Reverse Words in a String') },
  { id: 'longest-common-prefix', title: 'Longest Common Prefix', difficulty: 'Easy', subgroups: ['string-matching', 'trie-basics'], content: {
      description: 'Given an array of strings, find the longest string that is a prefix shared by all strings in the array. If no common prefix exists, return an empty string.',
      examples: [
        { input: 'strs = ["flower","flow","flight"]', output: '"fl"', explanation: '"fl" is the longest prefix common to all three strings.' },
        { input: 'strs = ["dog","racecar","car"]', output: '""', explanation: 'No character is shared at position 0 across all strings.' },
      ],
      constraints: ['1 <= strs.length <= 200', '0 <= strs[i].length <= 200', 'strs[i] consists of lowercase English letters.'],
      hints: [
        'Sort the array — only the first and last strings need to be compared character by character.',
        'Alternatively, pick any string as the candidate prefix and shrink it until all strings start with it.',
      ],
      leetcodeSlug: 'longest-common-prefix',
      gfgSlug: 'longest-common-prefix-in-an-array',
    },
  },
  { id: 'kmp-algorithm', title: 'KMP Algorithm', difficulty: 'Hard', subgroups: ['string-matching'], content: ph('KMP Algorithm') },
  { id: 'rabin-karp-algorithm', title: 'Rabin–Karp Algorithm', difficulty: 'Hard', subgroups: ['string-matching'], content: ph('Rabin–Karp Algorithm') },

  // ─── GROUP 2 · RECURSION & BACKTRACKING ──────────────────────────────────

  { id: 'combination-sum-i', title: 'Combination Sum I', difficulty: 'Medium', subgroups: ['subsets-combinations'], content: {
      description: 'Given an array of distinct positive integers and a target, return all unique combinations where the chosen numbers sum to the target. You may use each number an unlimited number of times. The order of combinations does not matter.',
      examples: [
        { input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]', explanation: '2+2+3=7 and 7=7.' },
        { input: 'candidates = [2,3,5], target = 8', output: '[[2,2,2,2],[2,3,3],[3,5]]', explanation: 'Three combinations reach 8.' },
      ],
      constraints: ['1 <= candidates.length <= 30', '2 <= candidates[i] <= 40', 'All candidates are distinct.', '1 <= target <= 40'],
      hints: [
        'Backtrack: at each step either include the current candidate again or move to the next one.',
        'Sort candidates first to prune branches where the remaining sum would go negative.',
      ],
      leetcodeSlug: 'combination-sum',
      gfgSlug: 'combination-sum',
    },
  },
  { id: 'combination-sum-ii', title: 'Combination Sum II', difficulty: 'Medium', subgroups: ['subsets-combinations'], content: ph('Combination Sum II') },
  { id: 'subsets-ii', title: 'Subsets II', difficulty: 'Medium', subgroups: ['subsets-combinations'], content: ph('Subsets II') },
  { id: 'power-set', title: 'Power Set', difficulty: 'Medium', subgroups: ['subsets-combinations'], content: ph('Power Set') },

  { id: 'palindrome-partitioning', title: 'Palindrome Partitioning', difficulty: 'Medium', subgroups: ['partitioning-backtrack'], content: {
      description: 'Given a string s, partition it into every possible list of substrings such that every substring in the partition is a palindrome. Return all such partitions.',
      examples: [
        { input: 's = "aab"', output: '[["a","a","b"],["aa","b"]]', explanation: '"a","a","b" and "aa","b" are both valid palindrome partitions.' },
        { input: 's = "a"', output: '[["a"]]', explanation: 'Single character is always a palindrome.' },
      ],
      constraints: ['1 <= s.length <= 16', 's consists of lowercase English letters.'],
      hints: [
        'Backtrack: at each position, try every possible end index. If the substring [start..end] is a palindrome, recurse on the rest.',
        'Precompute a 2-D DP table of isPalindrome[i][j] to avoid repeated palindrome checks.',
      ],
      leetcodeSlug: 'palindrome-partitioning',
      gfgSlug: 'palindrome-partitioning',
    },
  },

  { id: 'n-queens', title: 'N Queens', difficulty: 'Hard', subgroups: ['board-grid-backtracking'], content: ph('N Queens') },
  { id: 'sudoku-solver', title: 'Sudoku Solver', difficulty: 'Hard', subgroups: ['board-grid-backtracking'], content: ph('Sudoku Solver') },
  { id: 'knights-tour', title: "Knight's Tour", difficulty: 'Medium', subgroups: ['board-grid-backtracking'], content: ph("Knight's Tour") },
  { id: 'rat-in-a-maze', title: 'Rat in a Maze', difficulty: 'Medium', subgroups: ['board-grid-backtracking'], content: ph('Rat in a Maze') },

  { id: 'merge-sort', title: 'Merge Sort', difficulty: 'Easy', subgroups: ['merge-sort-divide'], content: {
      description: 'Implement the merge sort algorithm: recursively divide the array in half, sort each half, then merge the two sorted halves back together. Return the sorted array.',
      examples: [
        { input: 'arr = [38,27,43,3,9,82,10]', output: '[3,9,10,27,38,43,82]', explanation: 'Array sorted in ascending order.' },
        { input: 'arr = [5,1]', output: '[1,5]', explanation: 'Two elements swapped.' },
      ],
      constraints: ['1 <= arr.length <= 10^5', 'Values may be negative.'],
      hints: [
        'Base case: an array of length 0 or 1 is already sorted.',
        'The merge step uses two pointers — one for each half — and builds the result by always picking the smaller element.',
      ],
      leetcodeSlug: 'sort-an-array',
      gfgSlug: 'merge-sort',
    },
  },
  { id: 'count-inversions-ii', title: 'Count Inversions II', difficulty: 'Hard', subgroups: ['merge-sort-divide'], content: ph('Count Inversions II') },

  // ─── GROUP 3 · LINKED LIST ────────────────────────────────────────────────

  { id: 'middle-of-a-linked-list', title: 'Middle of a Linked List', difficulty: 'Easy', subgroups: ['fast-slow-pointers'], content: {
      description: 'Given the head of a singly linked list, return the middle node. If there are two middle nodes (even length), return the second one.',
      examples: [
        { input: 'head = [1,2,3,4,5]', output: 'Node 3', explanation: 'The middle of 5 nodes is the 3rd node.' },
        { input: 'head = [1,2,3,4,5,6]', output: 'Node 4', explanation: 'Two middles exist (3 and 4); return the second.' },
      ],
      constraints: ['The number of nodes is in the range [1, 100].', '1 <= Node.val <= 100'],
      hints: [
        'Use two pointers: slow moves one step at a time, fast moves two. When fast reaches the end, slow is at the middle.',
      ],
      leetcodeSlug: 'middle-of-the-linked-list',
      gfgSlug: 'finding-middle-element-in-a-linked-list',
    },
  },
  { id: 'detect-cycle-in-a-ll', title: 'Detect Cycle in a LL', difficulty: 'Easy', subgroups: ['fast-slow-pointers'], content: ph('Detect Cycle in a LL') },
  { id: 'remove-cycle-in-a-ll', title: 'Remove Cycle in a LL', difficulty: 'Medium', subgroups: ['fast-slow-pointers'], content: ph('Remove Cycle in a LL') },
  { id: 'is-ll-a-palindrome', title: 'Is LL a Palindrome', difficulty: 'Easy', subgroups: ['fast-slow-pointers'], content: ph('Is LL a Palindrome') },

  { id: 'reverse-linked-list', title: 'Reverse Linked List', difficulty: 'Easy', subgroups: ['reversal-rotation'], content: {
      description: 'Given the head of a singly linked list, reverse the list in-place and return the new head.',
      examples: [
        { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]', explanation: 'The list is fully reversed.' },
        { input: 'head = [1,2]', output: '[2,1]', explanation: 'Two-node list reversed.' },
      ],
      constraints: ['The number of nodes is in the range [0, 5000].', '-5000 <= Node.val <= 5000'],
      hints: [
        'Iterative: use three pointers (prev, curr, next). Redirect curr.next to prev, then advance all three.',
        'Recursive: reverse the rest of the list first, then fix the head pointer.',
      ],
      leetcodeSlug: 'reverse-linked-list',
      gfgSlug: 'reverse-a-linked-list',
    },
  },
  { id: 'reverse-linked-list-ii', title: 'Reverse Linked List II', difficulty: 'Medium', subgroups: ['reversal-rotation'], content: ph('Reverse Linked List II') },
  { id: 'reverse-nodes-in-k-groups', title: 'Reverse Nodes in K Groups', difficulty: 'Hard', subgroups: ['reversal-rotation'], content: ph('Reverse Nodes in K Groups') },
  { id: 'rotate-a-linked-list', title: 'Rotate a Linked List', difficulty: 'Medium', subgroups: ['reversal-rotation'], content: ph('Rotate a Linked List') },

  { id: 'merge-2-sorted-ll', title: 'Merge 2 Sorted LL', difficulty: 'Easy', subgroups: ['ll-merge-arithmetic'], content: {
      description: 'Given the heads of two sorted linked lists, merge them into one sorted linked list and return its head.',
      examples: [
        { input: 'l1 = [1,2,4], l2 = [1,3,4]', output: '[1,1,2,3,4,4]', explanation: 'Both lists merged in sorted order.' },
        { input: 'l1 = [], l2 = [0]', output: '[0]', explanation: 'Empty list merged with [0] gives [0].' },
      ],
      constraints: ['The number of nodes in each list is in the range [0, 50].', '-100 <= Node.val <= 100'],
      hints: [
        'Use a dummy head node to simplify edge cases. Compare the two current nodes and always attach the smaller one.',
        'After one list is exhausted, attach the remainder of the other list directly.',
      ],
      leetcodeSlug: 'merge-two-sorted-lists',
      gfgSlug: 'merge-two-sorted-linked-lists',
    },
  },
  { id: 'add-2-numbers', title: 'Add 2 Numbers', difficulty: 'Medium', subgroups: ['ll-merge-arithmetic'], content: ph('Add 2 Numbers') },
  { id: 'flatten-a-linked-list', title: 'Flatten a Linked List', difficulty: 'Medium', subgroups: ['ll-merge-arithmetic'], content: ph('Flatten a Linked List') },
  { id: 'clone-list-with-random-pointers', title: 'Clone List with Random Pointers', difficulty: 'Medium', subgroups: ['ll-cloning'], content: ph('Clone List with Random Pointers') },

  // ─── GROUPS 4–12 (all placeholders) ─────────────────────────────────────

  // Stacks & Queues
  { id: 'implement-queue-using-stack', title: 'Implement Queue using Stack', difficulty: 'Easy', subgroups: ['stack-queue-design'], content: ph('Implement Queue using Stack') },
  { id: 'implement-stack-using-queue', title: 'Implement Stack using Queue', difficulty: 'Easy', subgroups: ['stack-queue-design'], content: ph('Implement Stack using Queue') },
  { id: 'lru-cache', title: 'LRU Cache', difficulty: 'Medium', subgroups: ['stack-queue-design'], content: ph('LRU Cache') },
  { id: 'get-min-element-from-stack', title: 'Get Min Element from Stack', difficulty: 'Medium', subgroups: ['stack-queue-design'], content: ph('Get Min Element from Stack') },
  { id: 'sort-a-stack', title: 'Sort a Stack', difficulty: 'Medium', subgroups: ['stack-queue-design'], content: ph('Sort a Stack') },
  { id: 'next-greater-element-i', title: 'Next Greater Element I', difficulty: 'Easy', subgroups: ['sq-monotonic-stack'], content: ph('Next Greater Element I') },
  { id: 'next-greater-element-ii', title: 'Next Greater Element II', difficulty: 'Medium', subgroups: ['sq-monotonic-stack'], content: ph('Next Greater Element II') },
  { id: 'stock-span', title: 'Stock Span', difficulty: 'Medium', subgroups: ['sq-monotonic-stack'], content: ph('Stock Span') },
  { id: 'first-non-repeating-in-stream', title: '1st Non Repeating in Stream', difficulty: 'Easy', subgroups: ['queue-simulation'], content: ph('1st Non Repeating in Stream') },
  { id: 'reverse-first-k-elements-of-queue', title: 'Reverse 1st K Elements of Queue', difficulty: 'Easy', subgroups: ['queue-simulation'], content: ph('Reverse 1st K Elements of Queue') },
  { id: 'time-needed-to-buy-tickets', title: 'Time Needed to Buy Tickets', difficulty: 'Easy', subgroups: ['queue-simulation'], content: ph('Time Needed to Buy Tickets') },
  { id: 'valid-parentheses', title: 'Valid Parentheses', difficulty: 'Easy', subgroups: ['sq-applications'], content: ph('Valid Parentheses') },
  { id: 'celebrity-problem', title: 'Celebrity Problem', difficulty: 'Medium', subgroups: ['sq-applications'], content: ph('Celebrity Problem') },
  { id: 'circular-tour-gas-station', title: 'Circular Tour / Gas Station', difficulty: 'Medium', subgroups: ['sq-applications'], content: ph('Circular Tour Gas Station') },
  { id: 'rotting-oranges', title: 'Rotting Oranges', difficulty: 'Medium', subgroups: ['sq-applications', 'graphs-grid-bfs'], content: ph('Rotting Oranges') },

  // Binary Trees
  { id: 'preorder-traversal', title: 'Preorder Traversal', difficulty: 'Easy', subgroups: ['bt-traversals'], content: ph('Preorder Traversal') },
  { id: 'inorder-traversal', title: 'Inorder Traversal', difficulty: 'Easy', subgroups: ['bt-traversals'], content: ph('Inorder Traversal') },
  { id: 'postorder-traversal', title: 'Postorder Traversal', difficulty: 'Easy', subgroups: ['bt-traversals'], content: ph('Postorder Traversal') },
  { id: 'level-order-traversal', title: 'Level Order Traversal', difficulty: 'Medium', subgroups: ['bt-traversals'], content: ph('Level Order Traversal') },
  { id: 'zig-zag-traversal-of-bt', title: 'Zig Zag Traversal of BT', difficulty: 'Medium', subgroups: ['bt-traversals'], content: ph('Zig Zag Traversal of BT') },
  { id: 'morris-inorder-traversal', title: 'Morris Inorder Traversal', difficulty: 'Easy', subgroups: ['bt-traversals'], content: ph('Morris Inorder Traversal') },
  { id: 'minimum-distance-between-nodes', title: 'Minimum Distance between Nodes', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Minimum Distance between Nodes') },
  { id: 'symmetric-tree', title: 'Symmetric Tree', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Symmetric Tree') },
  { id: 'subtree-of-another-tree', title: 'Subtree of Another Tree', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Subtree of Another Tree') },
  { id: 'is-tree-height-balanced', title: 'Is Tree Height Balanced', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Is Tree Height Balanced') },
  { id: 'diameter-of-a-tree', title: 'Diameter of a Tree', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Diameter of a Tree') },
  { id: 'are-2-trees-identical-or-not', title: 'Are 2 Trees Identical or Not', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Are 2 Trees Identical or Not') },
  { id: 'check-if-bt-is-mirror-of-itself', title: 'Check if BT is Mirror of itself', difficulty: 'Easy', subgroups: ['bt-properties'], content: ph('Check if BT is Mirror of itself') },
  { id: 'kth-level-of-tree', title: 'Kth Level of Tree', difficulty: 'Medium', subgroups: ['bt-properties'], content: ph('Kth Level of Tree') },
  { id: 'max-width-of-bt', title: 'Max Width of BT', difficulty: 'Medium', subgroups: ['bt-properties'], content: ph('Max Width of BT') },
  { id: 'bottom-view-of-a-tree', title: 'Bottom View of a Tree', difficulty: 'Medium', subgroups: ['bt-views'], content: ph('Bottom View of a Tree') },
  { id: 'top-view-of-a-tree', title: 'Top View of a Tree', difficulty: 'Medium', subgroups: ['bt-views'], content: ph('Top View of a Tree') },
  { id: 'lowest-common-ancestor', title: 'Lowest Common Ancestor', difficulty: 'Medium', subgroups: ['bt-ancestors-paths'], content: ph('Lowest Common Ancestor') },
  { id: 'kth-ancestor', title: 'Kth Ancestor', difficulty: 'Hard', subgroups: ['bt-ancestors-paths'], content: ph('Kth Ancestor') },
  { id: 'max-path-sum', title: 'Max Path Sum', difficulty: 'Hard', subgroups: ['bt-ancestors-paths'], content: ph('Max Path Sum') },
  { id: 'construct-bt-from-inorder-preorder', title: 'Construct BT from Inorder & Preorder', difficulty: 'Medium', subgroups: ['bt-construction'], content: ph('Construct BT from Inorder Preorder') },
  { id: 'construct-bt-from-inorder-postorder', title: 'Construct BT from Inorder & Postorder', difficulty: 'Medium', subgroups: ['bt-construction'], content: ph('Construct BT from Inorder Postorder') },
  { id: 'transform-to-sum-tree', title: 'Transform to Sum Tree', difficulty: 'Medium', subgroups: ['bt-construction'], content: ph('Transform to Sum Tree') },
  { id: 'flatten-bt-to-ll', title: 'Flatten BT to LL', difficulty: 'Medium', subgroups: ['bt-construction'], content: ph('Flatten BT to LL') },

  // BST
  { id: 'validate-bst', title: 'Validate BST', difficulty: 'Medium', subgroups: ['bst-search-validate'], content: ph('Validate BST') },
  { id: 'kth-largest-in-bst', title: 'Kth Largest in BST', difficulty: 'Easy', subgroups: ['bst-search-validate'], content: ph('Kth Largest in BST') },
  { id: 'kth-smallest-in-bst', title: 'Kth Smallest in BST', difficulty: 'Medium', subgroups: ['bst-search-validate'], content: ph('Kth Smallest in BST') },
  { id: 'lca-in-bst', title: 'LCA in BST', difficulty: 'Hard', subgroups: ['bst-search-validate'], content: ph('LCA in BST') },
  { id: 'inorder-predecessor', title: 'Inorder Predecessor', difficulty: 'Medium', subgroups: ['bst-search-validate'], content: ph('Inorder Predecessor') },
  { id: 'inorder-successor', title: 'Inorder Successor', difficulty: 'Medium', subgroups: ['bst-search-validate'], content: ph('Inorder Successor') },
  { id: 'sorted-array-to-balanced-bst', title: 'Sorted Array to Balanced BST', difficulty: 'Easy', subgroups: ['bst-construction'], content: ph('Sorted Array to Balanced BST') },
  { id: 'construct-bst-from-preorder', title: 'Construct BST from Preorder', difficulty: 'Medium', subgroups: ['bst-construction'], content: ph('Construct BST from Preorder') },
  { id: 'bst-iterator', title: 'BST Iterator', difficulty: 'Easy', subgroups: ['bst-iterators'], content: ph('BST Iterator') },
  { id: 'flatten-bst-to-sorted-list', title: 'Flatten BST to Sorted List', difficulty: 'Medium', subgroups: ['bst-iterators'], content: ph('Flatten BST to Sorted List') },
  { id: 'populate-next-right-pointers', title: 'Populate Next Right Pointers', difficulty: 'Medium', subgroups: ['bst-iterators'], content: ph('Populate Next Right Pointers') },
  { id: 'recover-bst', title: 'Recover BST', difficulty: 'Hard', subgroups: ['bst-advanced'], content: ph('Recover BST') },
  { id: 'largest-bst-in-bt', title: 'Largest BST in BT', difficulty: 'Medium', subgroups: ['bst-advanced'], content: ph('Largest BST in BT') },
  { id: 'merge-2-bsts', title: 'Merge 2 BSTs', difficulty: 'Hard', subgroups: ['bst-advanced'], content: ph('Merge 2 BSTs') },
  { id: 'serialize-and-deserialize-bst', title: 'Serialize & Deserialize BST', difficulty: 'Hard', subgroups: ['bst-advanced'], content: ph('Serialize Deserialize BST') },

  // Heaps
  { id: 'heap-sort', title: 'Heap Sort', difficulty: 'Medium', subgroups: ['heap-basics'], content: ph('Heap Sort') },
  { id: 'k-most-frequent-elements', title: 'K Most Frequent Elements', difficulty: 'Medium', subgroups: ['top-k'], content: ph('K Most Frequent Elements') },
  { id: 'kth-smallest-element', title: 'Kth Smallest Element', difficulty: 'Medium', subgroups: ['top-k'], content: ph('Kth Smallest Element') },
  { id: 'merge-k-sorted-arrays', title: 'Merge K Sorted Arrays', difficulty: 'Easy', subgroups: ['k-way-merge'], content: ph('Merge K Sorted Arrays') },
  { id: 'smallest-range-in-k-sorted-lists', title: 'Smallest Range in K Sorted Lists', difficulty: 'Hard', subgroups: ['k-way-merge'], content: ph('Smallest Range in K Sorted Lists') },
  { id: 'median-from-stream', title: 'Median from Stream', difficulty: 'Hard', subgroups: ['two-heaps'], content: ph('Median from Stream') },

  // Tries
  { id: 'implement-a-trie', title: 'Implement a Trie', difficulty: 'Medium', subgroups: ['trie-basics'], content: ph('Implement a Trie') },
  { id: 'longest-string-with-all-prefix', title: 'Longest String with All Prefix', difficulty: 'Medium', subgroups: ['trie-basics'], content: ph('Longest String with All Prefix') },
  { id: 'implement-a-phone-directory', title: 'Implement a Phone Directory', difficulty: 'Medium', subgroups: ['trie-basics'], content: ph('Implement a Phone Directory') },
  { id: 'word-break-problem', title: 'Word Break Problem', difficulty: 'Medium', subgroups: ['prefix-applications'], content: ph('Word Break Problem') },

  // Graphs
  { id: 'bfs', title: 'BFS', difficulty: 'Medium', subgroups: ['graph-traversals'], content: ph('BFS') },
  { id: 'dfs', title: 'DFS', difficulty: 'Medium', subgroups: ['graph-traversals'], content: ph('DFS') },
  { id: 'flood-fill-algorithm', title: 'Flood Fill Algorithm', difficulty: 'Easy', subgroups: ['graph-traversals'], content: ph('Flood Fill Algorithm') },
  { id: 'number-of-provinces', title: 'Number of Provinces', difficulty: 'Medium', subgroups: ['graph-traversals'], content: ph('Number of Provinces') },
  { id: 'number-of-islands', title: 'Number of Islands', difficulty: 'Medium', subgroups: ['graph-traversals'], content: ph('Number of Islands') },
  { id: 'clone-a-graph', title: 'Clone a Graph', difficulty: 'Medium', subgroups: ['graph-traversals'], content: ph('Clone a Graph') },
  { id: 'undirected-using-bfs', title: 'Undirected using BFS', difficulty: 'Medium', subgroups: ['cycle-detection'], content: ph('Undirected using BFS') },
  { id: 'undirected-using-dfs', title: 'Undirected using DFS', difficulty: 'Medium', subgroups: ['cycle-detection'], content: ph('Undirected using DFS') },
  { id: 'directed-using-dfs', title: 'Directed using DFS', difficulty: 'Medium', subgroups: ['cycle-detection'], content: ph('Directed using DFS') },
  { id: 'directed-using-bfs', title: 'Directed using BFS', difficulty: 'Medium', subgroups: ['cycle-detection'], content: ph('Directed using BFS') },
  { id: 'topological-sorting-dfs', title: 'Topological Sorting DFS', difficulty: 'Medium', subgroups: ['topological-sort'], content: ph('Topological Sorting DFS') },
  { id: 'topological-sorting-bfs', title: 'Topological Sorting BFS', difficulty: 'Medium', subgroups: ['topological-sort'], content: ph('Topological Sorting BFS') },
  { id: 'course-schedule-ii', title: 'Course Schedule II', difficulty: 'Medium', subgroups: ['topological-sort'], content: ph('Course Schedule II') },
  { id: 'dijkstras-algorithm', title: "Dijkstra's Algorithm", difficulty: 'Hard', subgroups: ['shortest-path'], content: ph("Dijkstra's Algorithm") },
  { id: 'cheapest-flights-within-k-stops', title: 'Cheapest Flights within K Stops', difficulty: 'Medium', subgroups: ['shortest-path'], content: ph('Cheapest Flights within K Stops') },
  { id: 'bellman-ford-algorithm', title: 'Bellman Ford Algorithm', difficulty: 'Hard', subgroups: ['shortest-path'], content: ph('Bellman Ford Algorithm') },
  { id: 'floyd-warshall-algorithm', title: 'Floyd Warshall Algorithm', difficulty: 'Hard', subgroups: ['shortest-path'], content: ph('Floyd Warshall Algorithm') },
  { id: 'number-of-ways-to-arrive-at-destination', title: 'Number of Ways to Arrive at Destination', difficulty: 'Medium', subgroups: ['shortest-path'], content: ph('Number of Ways to Arrive at Destination') },
  { id: 'zero-one-matrix', title: '01 Matrix', difficulty: 'Medium', subgroups: ['graphs-grid-bfs'], content: ph('01 Matrix') },
  { id: 'prims-algorithm', title: "Prim's Algorithm", difficulty: 'Hard', subgroups: ['mst-union-find'], content: ph("Prim's Algorithm") },
  { id: 'kruskals-algorithm', title: "Kruskal's Algorithm", difficulty: 'Hard', subgroups: ['mst-union-find'], content: ph("Kruskal's Algorithm") },
  { id: 'most-stones-removed', title: 'Most Stones Removed', difficulty: 'Medium', subgroups: ['mst-union-find'], content: ph('Most Stones Removed') },
  { id: 'is-graph-bipartite', title: 'Is Graph Bipartite?', difficulty: 'Medium', subgroups: ['bipartite'], content: ph('Is Graph Bipartite') },
  { id: 'strongly-connected-components-kosarajus', title: "Strongly Connected Components (Kosaraju's)", difficulty: 'Hard', subgroups: ['scc-bridges'], content: ph("Strongly Connected Components Kosarajus") },
  { id: 'critical-connections-in-a-network', title: 'Critical Connections in a Network', difficulty: 'Hard', subgroups: ['scc-bridges'], content: ph('Critical Connections in a Network') },

  // Dynamic Programming
  { id: 'zero-one-knapsack', title: '0-1 Knapsack', difficulty: 'Medium', subgroups: ['knapsack-family'], content: ph('0-1 Knapsack') },
  { id: 'coin-change', title: 'Coin Change', difficulty: 'Medium', subgroups: ['knapsack-family'], content: ph('Coin Change') },
  { id: 'target-sum-subset', title: 'Target Sum Subset', difficulty: 'Medium', subgroups: ['knapsack-family'], content: ph('Target Sum Subset') },
  { id: 'unbounded-knapsack', title: 'Unbounded Knapsack', difficulty: 'Medium', subgroups: ['knapsack-family'], content: ph('Unbounded Knapsack') },
  { id: 'rod-cutting', title: 'Rod Cutting', difficulty: 'Hard', subgroups: ['knapsack-family'], content: ph('Rod Cutting') },
  { id: 'minimum-partitioning', title: 'Minimum Partitioning', difficulty: 'Hard', subgroups: ['knapsack-family'], content: ph('Minimum Partitioning') },
  { id: 'buy-and-sell-stocks-ii', title: 'Buy & Sell Stocks II', difficulty: 'Medium', subgroups: ['dp-stocks'], content: ph('Buy and Sell Stocks II') },
  { id: 'longest-common-subsequence', title: 'Longest Common Subsequence', difficulty: 'Medium', subgroups: ['strings-subsequences'], content: ph('Longest Common Subsequence') },
  { id: 'longest-common-substring', title: 'Longest Common Substring', difficulty: 'Medium', subgroups: ['strings-subsequences'], content: ph('Longest Common Substring') },
  { id: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence', difficulty: 'Medium', subgroups: ['strings-subsequences'], content: ph('Longest Increasing Subsequence') },
  { id: 'edit-distance', title: 'Edit Distance', difficulty: 'Medium', subgroups: ['strings-subsequences'], content: ph('Edit Distance') },
  { id: 'longest-palindromic-subsequence', title: 'Longest Palindromic Subsequence', difficulty: 'Medium', subgroups: ['strings-subsequences'], content: ph('Longest Palindromic Subsequence') },
  { id: 'longest-bitonic-subsequence', title: 'Longest Bitonic Subsequence', difficulty: 'Hard', subgroups: ['strings-subsequences'], content: ph('Longest Bitonic Subsequence') },
  { id: 'wildcard-pattern-matching', title: 'Wildcard Pattern Matching', difficulty: 'Hard', subgroups: ['strings-subsequences'], content: ph('Wildcard Pattern Matching') },
  { id: 'nth-catalan', title: 'Nth Catalan', difficulty: 'Medium', subgroups: ['catalan-counting'], content: ph('Nth Catalan') },
  { id: 'unique-bsts', title: 'Unique BSTs', difficulty: 'Medium', subgroups: ['catalan-counting'], content: ph('Unique BSTs') },
  { id: 'palindromic-partitioning', title: 'Palindromic Partitioning', difficulty: 'Medium', subgroups: ['dp-partition'], content: ph('Palindromic Partitioning') },
  { id: 'mcm', title: 'MCM', difficulty: 'Hard', subgroups: ['dp-partition'], content: ph('MCM') },
  { id: 'egg-dropping', title: 'Egg Dropping', difficulty: 'Hard', subgroups: ['dp-partition'], content: ph('Egg Dropping') },

  // Greedy (standalone group)
  { id: 'assign-cookies', title: 'Assign Cookies', difficulty: 'Easy', subgroups: ['coins-assignment'], content: ph('Assign Cookies') },
  { id: 'indian-coins', title: 'Indian Coins', difficulty: 'Easy', subgroups: ['coins-assignment'], content: ph('Indian Coins') },
  { id: 'fractional-knapsack', title: 'Fractional Knapsack', difficulty: 'Medium', subgroups: ['coins-assignment'], content: ph('Fractional Knapsack') },
  { id: 'job-scheduling', title: 'Job Scheduling', difficulty: 'Medium', subgroups: ['scheduling'], content: ph('Job Scheduling') },
  { id: 'activity-selection', title: 'Activity Selection', difficulty: 'Medium', subgroups: ['scheduling'], content: ph('Activity Selection') },
  { id: 'max-length-of-pair-chain', title: 'Max Length of Pair Chain', difficulty: 'Medium', subgroups: ['scheduling'], content: ph('Max Length of Pair Chain') },

  // Math, Bits & Misc
  { id: 'power-of-two', title: 'Power of Two', difficulty: 'Easy', subgroups: ['bits-misc'], content: ph('Power of Two') },
  { id: 'max-xor-of-two-numbers', title: 'Max XOR of Two Numbers', difficulty: 'Medium', subgroups: ['bits-misc'], content: ph('Max XOR of Two Numbers') },
  { id: 'xor-beauty-of-array', title: 'XOR Beauty of Array', difficulty: 'Medium', subgroups: ['bits-misc'], content: ph('XOR Beauty of Array') },
  { id: 'watering-plants-ii', title: 'Watering Plants II', difficulty: 'Medium', subgroups: ['bits-misc'], content: ph('Watering Plants II') },
];

return { GROUPS, SUBGROUPS, PROBLEMS };
})();
