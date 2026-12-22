const problems = [
  {
    "key": "pair",
    "title": "Two Sum",
    "topic": "Arrays",
    "difficulty": "Easy",
    "question": "Find two different indices whose values add up to a target.",
    "example": "[2, 7, 11, 15] · target 9",
    "hints": [
      "If one entry is x, what value would complete the pair?",
      "Look for target minus x in a map of earlier values to indices before inserting x.",
      "For [3,3] with target 6, you need two different indices."
    ]
  },
  {
    "key": "reverse",
    "title": "Reverse Linked List",
    "topic": "Linked lists",
    "difficulty": "Easy",
    "question": "Reverse the links in a singly linked list and return its new head.",
    "example": "1 → 2 → 3 → 4",
    "hints": [
      "What information disappears when you change one next pointer?",
      "Before you turn B’s link back toward A, what should you save so you can still reach C?",
      "The old head becomes the tail and must point to null."
    ]
  },
  {
    "key": "stack",
    "title": "Daily Temperatures",
    "topic": "Stacks",
    "difficulty": "Medium",
    "question": "For each day, find how long until a warmer day. Use zero if none comes.",
    "example": "[73, 74, 75, 71, 69, 72, 76, 73]",
    "hints": [
      "Which previous positions are still waiting for an answer?",
      "Store unresolved indices on a stack. Pop only indices whose values are strictly smaller than the current value, then push the current index.",
      "Equal temperatures must keep waiting."
    ]
  },
  {
    "key": "tree",
    "title": "Maximum Tree Depth",
    "topic": "Trees",
    "difficulty": "Easy",
    "question": "Count the nodes on the longest path from the root to a leaf.",
    "example": "[3, 9, 20, null, null, 15, 7]",
    "hints": [
      "How do the heights of the children determine the parent's height?",
      "For depth counted in nodes, return zero for an empty subtree. Otherwise add one to the greater child depth.",
      "A lone root has depth one in nodes and zero in edges."
    ]
  },
  {
    "key": "brackets",
    "title": "Valid Parentheses",
    "topic": "Stacks",
    "difficulty": "Easy",
    "question": "Check whether every bracket closes in the correct order.",
    "example": "([{}])",
    "hints": [
      "Which unclosed symbol must the next closing symbol match?",
      "Push openers onto a stack. Reject a closer if the stack is empty or the top mismatches. Otherwise pop the top. Require an empty stack at the end.",
      "([)] has balanced counts but fails the nesting rule."
    ]
  },
  {
    "key": "window",
    "title": "Longest Unique Substring",
    "topic": "Strings",
    "difficulty": "Medium",
    "question": "Find the length of the longest substring without repeating characters.",
    "example": "abcabcbb",
    "hints": [
      "When a character repeats, which starting positions are no longer possible?",
      "Track each character’s last index. Move the left boundary past an in-window duplicate, then update the best length.",
      "abba tests whether the left boundary moves backwards."
    ]
  },
  {
    "key": "prefix",
    "title": "Subarray Sum Equals K",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "Count contiguous subarrays whose sum equals k.",
    "example": "[1, -1, 1] · k = 1",
    "hints": [
      "If you know the total up to both ends of a slice, how could you isolate its sum?",
      "Suppose your running total is 7 and you want a slice worth 3 ending here. What earlier running total would you look for?",
      "Seed zero once. For [0,0] and k=0 there are three matches."
    ]
  },
  {
    "key": "bfs",
    "title": "Shortest Path in a Grid",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Reach the exit in the fewest horizontal or vertical steps through open cells.",
    "example": "S . # / # . E",
    "hints": [
      "Circle every cell one move from the entrance. Which new cells could you circle on the next move?",
      "Use a FIFO queue and mark nodes when enqueued. Each layer costs one step.",
      "Check a blocked destination and a start equal to the goal."
    ]
  },
  {
    "key": "islands",
    "title": "Number of Islands",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Count groups of land cells connected vertically or horizontally.",
    "example": "110 / 010 / 001",
    "hints": [
      "If you encounter new land, what else can you mark before counting again?",
      "Scan cells. Each unseen land cell starts one traversal. Mark its four-directionally connected land as visited.",
      "Two cells touching only diagonally are separate under four-way adjacency."
    ]
  },
  {
    "key": "cycle",
    "title": "Linked List Cycle",
    "topic": "Linked lists",
    "difficulty": "Easy",
    "question": "Does following the next pointers eventually revisit a node?",
    "example": "A → B → C → B",
    "hints": [
      "How could you tell that traversal repeats without storing every visited node?",
      "Start both pointers at the head. Advance one pointer once and the other twice per round. A meeting after movement implies a cycle. Stop safely if the fast pointer cannot advance twice.",
      "A single node pointing to itself is already a cycle. Compare node identity, not values."
    ]
  },
  {
    "key": "bst",
    "title": "Validate Binary Search Tree",
    "topic": "Trees",
    "difficulty": "Medium",
    "question": "Check that every subtree obeys strict binary search ordering.",
    "example": "[5, 1, 7, null, null, 4, 8]",
    "hints": [
      "Can a node satisfy its parent but violate an ancestor's constraint?",
      "Carry open lower and upper bounds down the tree. Tighten the upper bound on left turns and the lower bound on right turns.",
      "With strict ordering, a duplicate fails. A node 12 below the left child of root 10 also fails."
    ]
  },
  {
    "key": "heap",
    "title": "Kth Largest Element",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "Find the kth largest value, counting duplicate entries separately.",
    "example": "[3, 2, 1, 5, 6, 4] · k = 2",
    "hints": [
      "Of the best k values seen so far, which would you discard first?",
      "Insert each value into a min-heap. Remove the minimum whenever its size exceeds k. Its root is the kth largest once full.",
      "For [5,5,1] and k=2, the second largest is 5 when duplicates count."
    ]
  },
  {
    "key": "trie",
    "title": "Prefix Search",
    "topic": "Strings",
    "difficulty": "Medium",
    "question": "After inserting words, check whether any begins with a query prefix.",
    "example": "apple, pear · prefix app",
    "hints": [
      "Write apple and apply side by side. How far can you read before the words differ?",
      "Follow one child per character. Mark complete words at their endpoints. Prefix queries only require the path.",
      "Inserting apple makes app a prefix but does not insert app as a word."
    ]
  },
  {
    "key": "topo",
    "title": "Course Schedule",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Can you complete every course given the prerequisite pairs?",
    "example": "A needs B · B needs C",
    "hints": [
      "Which task can start without waiting?",
      "Suppose a course needs both maths and physics. Track how many requirements are still unmet after you finish maths.",
      "If fewer than all vertices are processed, a directed cycle remains. Include isolated vertices."
    ]
  },
  {
    "key": "deque",
    "title": "Sliding Window Maximum",
    "topic": "Arrays",
    "difficulty": "Hard",
    "question": "Find the largest value in each consecutive window of size k.",
    "example": "[1, 3, -1, -3, 5, 3] · k = 3",
    "hints": [
      "When a larger, newer value arrives, can an older smaller value ever win again?",
      "Imagine a 4 followed by a 9 in the same window. Which leaves first, and could the 4 ever be the maximum while the 9 remains?",
      "For equal values, keep the newer index if discarding ties. A window of length one returns every value."
    ]
  },
  {
    "key": "interval",
    "title": "Merge Intervals",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "Combine overlapping closed intervals into disjoint intervals.",
    "example": "[1, 4], [3, 8], [9, 10]",
    "hints": [
      "In what order could you tell when an interval can no longer be extended?",
      "Sort by start. For closed intervals, merge if the next start is at most the current end, keeping the larger end. Otherwise start a new interval.",
      "A nested interval must not shrink the result. Confirm whether touching endpoints should merge."
    ]
  },
  {
    "key": "lru",
    "title": "LRU Cache",
    "topic": "Design",
    "difficulty": "Medium",
    "question": "Design a constant-time cache that evicts the least recently used key when full.",
    "example": "capacity 2 · put A, put B, get A, put C",
    "hints": [
      "Which two operations need fast access to both a key and its position in recency order?",
      "Map keys to doubly linked nodes. Move successful reads and updates to the recent end. Evict from the other end when capacity is exceeded.",
      "An update of an existing key changes recency without increasing size. Zero capacity retains nothing."
    ]
  },
  {
    "key": "queue",
    "title": "Queue Using Stacks",
    "topic": "Stacks",
    "difficulty": "Easy",
    "question": "Implement a first-in, first-out queue using two stacks.",
    "example": "push 4, push 7, pop",
    "hints": [
      "How many reversals does it take to expose the oldest item first?",
      "Push onto the input stack. When the output stack is empty, transfer all input items onto it. Read or pop its top.",
      "Never transfer while the output stack still holds older elements. Handle removal from an empty queue explicitly."
    ]
  },
  {
    "key": "partition",
    "title": "Equal Subset Partition",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "Can you divide positive integers into two groups with equal sums?",
    "example": "[1, 5, 11, 5]",
    "hints": [
      "What total must each group reach? Check parity first.",
      "Start with sum zero reachable. For each positive item, update reachable sums downward from half the total to avoid reusing that item.",
      "Try [1,2,5]. An ascending update may reuse a 2."
    ]
  },
  {
    "key": "search",
    "title": "Ship Packages Within Days",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "Find the smallest daily capacity that ships all packages in order within d days.",
    "example": "[3, 2, 2, 4, 1, 4] · d = 3",
    "hints": [
      "If one candidate works, which larger candidates also work?",
      "Binary search for the first feasible candidate using a simulation as the predicate.",
      "Check both endpoints and a single package."
    ]
  },
  {
    "key": "dijkstra",
    "title": "Cheapest Route",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Find minimum costs from one source with nonnegative edge weights.",
    "example": "A → B (9), A → C (2), C → B (2)",
    "hints": [
      "Can a newly discovered route improve a previously seen distance?",
      "For nonnegative edges, take the lowest tentative distance from a min-heap. Skip stale entries and push any shorter distances found through this node.",
      "Compare a direct cost of 9 against two edges costing 2 each."
    ]
  },
  {
    "key": "bellman",
    "title": "Negative Edge Paths",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Find distances from a source with possibly negative edges and detect reachable negative cycles.",
    "example": "A → B (3), B → C (-2)",
    "hints": [
      "A negative edge can invalidate a greedy final choice. Think in edge counts.",
      "Start the source at zero and other distances at infinity. Relax reachable edges for up to V minus one rounds, then check for further improvements.",
      "A reachable negative cycle can make downstream distances unbounded below."
    ]
  },
  {
    "key": "dsu",
    "title": "Dynamic Connectivity",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "As cables are added, tell whether two towns are connected.",
    "example": "join A–B, join B–C, query A–C",
    "hints": [
      "What identifier could represent an entire connected group?",
      "Track a parent per node. Find the roots with path compression and attach the smaller group to the larger root during union.",
      "Joining two nodes that already share a root must not change the component count. Deletions require a different strategy."
    ]
  },
  {
    "key": "range",
    "title": "Mutable Range Sum",
    "topic": "Trees",
    "difficulty": "Medium",
    "question": "Support point assignments and inclusive range sums efficiently.",
    "example": "[1, 3, 5] · set index 1 to 2 · sum 0…2",
    "hints": [
      "Can you combine a few partial sums instead of touching every item after a change?",
      "With a one-based Fenwick tree, add the change along i += i & -i. Read a prefix along i -= i & -i. Subtract prefix(l-1) from prefix(r).",
      "For assignment, add the new value minus the previous one. Stop updates past n and prefix reads at zero. Never start an update at index zero."
    ]
  }
];
