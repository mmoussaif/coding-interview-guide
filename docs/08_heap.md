
### 23) Heap Properties

**Concept in plain English**
A heap is a specialized, tree-based data structure that implements a Priority Queue. Unlike
regular queues (FIFO), priority queues remove elements based on priority - highest priority
first, regardless of insertion order. Heaps maintain two key properties: complete binary
tree structure and heap order property.

**Visual: Queue vs Priority Queue**

```
Regular Queue (FIFO):
Enqueue: [A, B, C] → Dequeue: A, B, C (order matters)

Priority Queue:
Enqueue: [A(priority:3), B(priority:1), C(priority:2)]
Dequeue: B, C, A (priority order: 1, 2, 3)
```

**Two Types of Heaps**

**Min Heap**

- Smallest value at root (highest priority)
- Smallest value removed first
- All descendants ≥ ancestors

**Max Heap**

- Largest value at root (highest priority)
- Largest value removed first
- All descendants ≤ ancestors

**Visual: Min Heap vs Max Heap**

```
Min Heap:              Max Heap:
      🔴 14                   🔴 68
     /   \                   /   \
  🟢 19  🔵 16            🟢 65  🔵 30
   / \   / \              / \   / \
🟡21⚪26🟣19🔴68        🟡19⚪26🟣16🔴14

Root = smallest          Root = largest
Remove smallest first    Remove largest first
```

**Heap Properties**

For a binary tree to be a heap, it must satisfy two properties:

**1. Structure Property**
A complete binary tree: every level is completely filled, except possibly the lowest level,
which is filled contiguously from left to right.

**Visual: Complete vs Incomplete**

```
Complete Binary Tree (✓):    Incomplete (✗):
      🔴 14                        🔴 14
     /   \                       /   \
  🟢 19  🔵 16                🟢 19  🔵 16
   / \   / \                   / \     \
🟡21⚪26🟣19🔴68            🟡21⚪26    🔴68

All levels filled except      Missing nodes in
last level (left to right)    middle/right
```

**2. Order Property**

**Min Heap**: All descendants ≥ ancestors (recursive property)

- Root ≤ all nodes in left subtree
- Root ≤ all nodes in right subtree
- Applies recursively to every node

**Max Heap**: All descendants ≤ ancestors

- Root ≥ all nodes in left subtree
- Root ≥ all nodes in right subtree

**Visual: Order Property (Min Heap)**

```
Min Heap:
        🔴 14 (root)
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21⚪26🟣19🔴68

Order check:
- 14 ≤ 19, 16 ✓
- 14 ≤ 21, 26, 19, 68 ✓ (all descendants)
- 19 ≤ 21, 26 ✓
- 16 ≤ 19, 68 ✓

Unlike BST, duplicates allowed!
```

**Key Differences from BST**

- **BST**: Left < root < right (strict ordering)
- **Heap**: Parent ≤ children (min heap) or Parent ≥ children (max heap)
- **BST**: No duplicates typically
- **Heap**: Duplicates allowed ✓

**Implementation: Array-Based**

Heaps are drawn as trees but implemented using arrays! This is efficient and uses no
pointers.

**Visual: Tree to Array Mapping**

```
Binary Heap Tree:              Array (1-based indexing):
        🔴 14                        Index: 0  1  2  3  4  5  6  7  8  9
       /   \                        Value: [0, 14,19,16,21,26,19,68,65,30]
    🟢 19  🔵 16
     / \   / \                      Note: Index 0 unused (sentinel)
  🟡21⚪26🟣19🔴68                    Start at index 1!
   / \
🟢65🔴30

BFS order (level by level, left to right):
Level 0: 14 (index 1)
Level 1: 19 (index 2), 16 (index 3)
Level 2: 21 (index 4), 26 (index 5), 19 (index 6), 68 (index 7)
Level 3: 65 (index 8), 30 (index 9)
```

**One-Based Indexing**

We start at index 1 (not 0) to simplify parent/child calculations. Index 0 is unused
(sentinel value).

**Formulas (where i is node index)**

```
leftChild = 2 * i
rightChild = 2 * i + 1
parent = i // 2 (integer division)
```

**Visual: Finding Children and Parent**

```
Array: [0, 14, 19, 16, 21, 26, 19, 68, 65, 30]
        ↑   ↑   ↑   ↑   ↑   ↑   ↑   ↑   ↑   ↑
Index:  0   1   2   3   4   5   6   7   8   9

Find children and parent of node at index 2 (value 19):

Tree view:
        🔴 14 (index 1)
       /   \
    🟢 19  🔵 16 (index 3)
(index 2)  / \
      🟡21⚪26 (index 4, 5)

For node at index 2 (value 19):
- Left child: 2 * 2 = 4 → value 21 ✓
- Right child: 2 * 2 + 1 = 5 → value 26 ✓
- Parent: 2 // 2 = 1 → value 14 ✓
```

**Visual: Why Index 1 (Not 0)?**

```
If root at index 0:
- Left child: 2 * 0 = 0 ❌ (would point to itself!)
- Right child: 2 * 0 + 1 = 1 ✓
- Parent: 0 // 2 = 0 ❌ (would point to itself!)

If root at index 1:
- Left child: 2 * 1 = 2 ✓
- Right child: 2 * 1 + 1 = 3 ✓
- Parent: 1 // 2 = 0 (sentinel, safe) ✓

Index 1 makes formulas work perfectly!
```

**Key insight**
Complete binary tree structure + contiguous array filling (BFS order) + one-based indexing
= simple parent/child formulas with no pointers needed!

**Code snippet: Basic Heap Structure**

```python
class Heap:
    """
    Binary Heap implementation using array (1-based indexing).

    Structure:
    - Index 0: Unused (sentinel)
    - Index 1+: Heap elements in BFS order

    Formulas:
    - leftChild(i) = 2 * i
    - rightChild(i) = 2 * i + 1
    - parent(i) = i // 2
    """
    def __init__(self):
        self.heap = [0]  # Index 0 unused (sentinel)

    def left_child(self, i):
        """Get left child index of node at index i."""
        return 2 * i

    def right_child(self, i):
        """Get right child index of node at index i."""
        return 2 * i + 1

    def parent(self, i):
        """Get parent index of node at index i."""
        return i // 2
```

**Time and space**

- **Structure**: O(n) space for array
- **Access**: O(1) to get root (min/max)
- **Formulas**: O(1) to calculate parent/children

**Interview narrative**
"A heap is a complete binary tree stored in an array. It maintains two properties: structure
(complete tree, filled left to right) and order (min heap: parent ≤ children, max heap:
parent ≥ children). We use 1-based indexing so parent/child formulas work: left = 2i,
right = 2i+1, parent = i//2. This gives O(1) access to root and O(1) navigation without
pointers."

**Push and Pop Operations**

**Concept in plain English**
We can read the min/max value in O(1) by accessing the root. Push and pop are more
complex but still efficient at O(log n). Push adds an element and "percolates up" to maintain
order. Pop removes the root, replaces it with the last element, then "percolates down" to
restore order.

**Push Operation**

**Visual: Pushing 17 into min heap**

```
Initial heap: [14,19,16,21,26,19,68,65,30]
        🔴 14
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21⚪26🟣19🔴68
   / \
🟢65🔴30

Step 1: Add 17 at next position (index 10)
        🔴 14
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21⚪26🟣19🔴68
   / \   /
🟢65🔴30🟠17 (new, violates order!)

Step 2: Compare 17 with parent (26)
        17 < 26 → Swap!
        🔴 14
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21🟠17🟣19🔴68
   / \   /
🟢65🔴30⚪26

Step 3: Compare 17 with new parent (19)
        17 < 19 → Swap!
        🔴 14
       /   \
    🟠 17  🔵 16
     / \   / \
  🟡21🟢19🟣19🔴68
   / \   /
🟢65🔴30⚪26

Step 4: Compare 17 with new parent (14)
        17 > 14 → Stop! ✓

Final heap: [14,17,16,21,19,19,68,65,30,26]
```

**Key insight: Percolate up (bubble up)**
When pushing, we add at the end (maintains structure), then swap up with parent until
order property is satisfied. This is O(log n) because we traverse at most the height.

**Code snippet: Push**

```python
def push(self, val):
    """
    Push value into heap and percolate up to maintain order.

    Algorithm:
    1. Append value to end of array (maintains structure property)
    2. Compare with parent
    3. If smaller (min heap), swap with parent
    4. Repeat until parent is smaller or reach root

    Time: O(log n) - height of tree
    """
    self.heap.append(val)  # Add to end (next position in complete tree)
    i = len(self.heap) - 1  # Index of new element

    # Percolate up: swap with parent while violating order property
    while i > 1 and self.heap[i] < self.heap[i // 2]:
        # Swap with parent
        self.heap[i], self.heap[i // 2] = self.heap[i // 2], self.heap[i]
        i = i // 2  # Move to parent
```

**Pop Operation**

**Visual: The wrong way**

```
Pop root (14):
        ❌ (empty)
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21⚪26🟣19🔴68
   / \
🟢65🔴30

Replace with min(19, 16) = 16:
        🔵 16
       /   \
    🟢 19  ❌ (empty) ← Structure violated!
     / \   / \
  🟡21⚪26🟣19🔴68
   / \
🟢65🔴30

Missing node at level 2! ❌
```

**Visual: The correct way**

```
Initial heap: [14,19,16,21,26,19,68,65,30]
        🔴 14 (to remove)
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21⚪26🟣19🔴68
   / \
🟢65🔴30

Step 1: Store root (14) to return
Step 2: Replace root with last element (30)
        🔴 30 (violates order!)
       /   \
    🟢 19  🔵 16
     / \   / \
  🟡21⚪26🟣19🔴68
   /
🟢65

Step 3: Percolate down: swap with min(19, 16) = 16
        🔵 16
       /   \
    🟢 19  🔴 30
     / \   / \
  🟡21⚪26🟣19🔴68
   /
🟢65

Step 4: Continue: swap 30 with min(19, 68) = 19
        🔵 16
       /   \
    🔴 30  🟢 19
     / \   / \
  🟡21⚪26🟣19🔴68
   /
🟢65

Step 5: Continue: swap 30 with min(21, 26) = 21
        🔵 16
       /   \
    🟡 21  🟢 19
     / \   / \
  🔴30⚪26🟣19🔴68
   /
🟢65

Step 6: 30 has no children → Stop! ✓

Final heap: [16,21,19,30,26,19,68,65]
```

**Key insight: Percolate down (bubble down)**
When popping, we replace root with last element (maintains structure), then swap down
with smaller child until order property is satisfied. This is O(log n).

**Code snippet: Pop**

```python
def pop(self):
    """
    Pop and return root (min for min-heap, max for max-heap).

    Algorithm:
    1. If empty, return None
    2. If only one element, pop and return
    3. Store root value
    4. Replace root with last element (maintains structure)
    5. Percolate down: swap with smaller child until order satisfied

    Time: O(log n) - height of tree
    """
    if len(self.heap) == 1:
        return None  # Empty heap
    if len(self.heap) == 2:
        return self.heap.pop()  # Only one element

    res = self.heap[1]  # Store root value
    # Move last element to root (maintains structure property)
    self.heap[1] = self.heap.pop()
    i = 1

    # Percolate down: swap with smaller child while violating order
    while 2 * i < len(self.heap):  # While has left child
        # Check if has right child and right < left
        if (2 * i + 1 < len(self.heap) and
            self.heap[2 * i + 1] < self.heap[2 * i] and
            self.heap[i] > self.heap[2 * i + 1]):
            # Swap with right child (smaller)
            self.heap[i], self.heap[2 * i + 1] = self.heap[2 * i + 1], self.heap[i]
            i = 2 * i + 1
        elif self.heap[i] > self.heap[2 * i]:
            # Swap with left child
            self.heap[i], self.heap[2 * i] = self.heap[2 * i], self.heap[i]
            i = 2 * i
        else:
            break  # Order property satisfied

    return res
```

**Visual: Pop cases**

```
Case 1: No children
  Node is leaf → Stop ✓

Case 2: Only left child (complete tree guarantees this)
  Compare with left child
  If node > left → Swap, continue
  Else → Stop ✓

Case 3: Two children
  Compare with min(left, right)
  If node > min → Swap with min, continue
  Else → Stop ✓
```

**Time Complexity Summary**

| Operation   | Time Complexity |
| ----------- | --------------- |
| Get Min/Max | O(1)            |
| Push        | O(log n)        |
| Pop         | O(log n)        |

**Interview narrative**
"To push, I add the element at the end to maintain structure, then percolate up by swapping
with parent until order is satisfied - O(log n). To pop, I replace root with last element
to maintain structure, then percolate down by swapping with smaller child until order is
satisfied - O(log n). Both operations maintain the complete binary tree structure and heap
order property."

**Heapify: Building Heap in O(n) Time**

**Concept in plain English**
Building a heap by pushing elements one-by-one takes O(n log n) time. Heapify builds a heap
from an array in O(n) time by starting from the first non-leaf node and percolating down
backwards to the root. We skip leaf nodes since they can't percolate down.

**Visual: Naive approach vs Heapify**

```
Naive approach (push one-by-one):
Push 14 → O(log 1)
Push 19 → O(log 2)
Push 16 → O(log 3)
...
Push n elements → O(n log n) total ❌

Heapify approach:
Start from first non-leaf (n/2)
Percolate down backwards to root
Total → O(n) ✓
```

**Visual: Why start from n/2?**

```
Complete binary tree with n elements (1-based indexing):

In a complete binary tree:
- Leaf nodes are at indices > n//2
- Non-leaf nodes are at indices ≤ n//2
- Last element's parent is at index n//2

Example with n=8 elements (indices 1-8):
        🔴 1
       /   \
    🟢 2  🔵 3
     / \   / \
  🟡4⚪5🟣6🔴7
   /
🟢8

Non-leaf nodes: 1, 2, 3, 4 (indices ≤ 8//2 = 4)
Leaf nodes: 5, 6, 7, 8 (indices > 4)

Start heapify from index 4 (first non-leaf)
Work backwards: 4 → 3 → 2 → 1 (root)
Skip indices 5-8 (they're leaves, can't percolate down)
```

**Algorithm: Heapify**

**Visual: Heapify process**

```
Input array: [14,19,16,21,26,19,68,65,30]
Step 1: Move 0th element to end
        [19,16,21,26,19,68,65,30,14]

Step 2: Find first non-leaf = n//2 = 8//2 = 4
        Start percolating from index 4 backwards

Index 4 (value 26): Already a leaf? No, check children
  - Left child: 2*4=8 (value 30)
  - Right child: 2*4+1=9 (out of bounds)
  - 26 < 30? Yes → No swap needed ✓

Index 3 (value 21): Check children
  - Left child: 2*3=6 (value 68)
  - Right child: 2*3+1=7 (value 65)
  - min(68,65) = 65
  - 21 < 65? Yes → No swap needed ✓

Index 2 (value 16): Check children
  - Left child: 2*2=4 (value 26)
  - Right child: 2*2+1=5 (value 19)
  - min(26,19) = 19
  - 16 < 19? Yes → No swap needed ✓

Index 1 (value 19): Check children
  - Left child: 2*1=2 (value 16)
  - Right child: 2*1+1=3 (value 21)
  - min(16,21) = 16
  - 19 > 16? Yes → Swap with left child!

After swap at index 1:
  [16,19,21,26,19,68,65,30,14]

Continue percolating 19 down from index 2...
```

**Key insight**
We start from the first non-leaf node (n/2) and work backwards to the root, percolating
down at each step. Leaf nodes are skipped because they have no children to swap with.
This builds the heap bottom-up, which is more efficient than top-down (push one-by-one).

**Code snippet: Heapify**

```python
def heapify(self, arr):
    """
    Build heap from array in O(n) time.

    Algorithm:
    1. Move 0th element to end (for 1-based indexing)
    2. Start from first non-leaf node (n//2)
    3. Work backwards to root (index 1)
    4. At each node, percolate down (same as pop)

    Why O(n)?
    - Only non-leaf nodes percolate (n/2 nodes)
    - Nodes at level h percolate at most h levels
    - Mathematical sum simplifies to O(n)

    Time: O(n) - linear time!
    Space: O(1) - in-place
    """
    # Move 0th element to end (for 1-based indexing)
    arr.append(arr[0])
    self.heap = arr

    # Start from first non-leaf node (n//2)
    # Work backwards to root (index 1)
    cur = (len(self.heap) - 1) // 2

    while cur > 0:
        # Percolate down from current node
        i = cur
        while 2 * i < len(self.heap):  # While has left child
            # Check if has right child and right < left
            if (2 * i + 1 < len(self.heap) and
                self.heap[2 * i + 1] < self.heap[2 * i] and
                self.heap[i] > self.heap[2 * i + 1]):
                # Swap with right child (smaller)
                self.heap[i], self.heap[2 * i + 1] = self.heap[2 * i + 1], self.heap[i]
                i = 2 * i + 1
            elif self.heap[i] > self.heap[2 * i]:
                # Swap with left child
                self.heap[i], self.heap[2 * i] = self.heap[2 * i], self.heap[i]
                i = 2 * i
            else:
                break  # Order property satisfied

        cur -= 1  # Move to previous non-leaf node
```

**Visual: Why O(n) instead of O(n log n)?**

```
Tree levels and work:
Level 3 (leaves): n/2 nodes, 0 percolations (skipped) ✓
Level 2: n/4 nodes, at most 1 percolation each
Level 1: n/8 nodes, at most 2 percolations each
Level 0 (root): 1 node, at most log n percolations

Total work:
n/4 * 1 + n/8 * 2 + n/16 * 3 + ... + 1 * log n

Mathematical sum: O(n) ✓

Intuition: Most nodes are leaves (no work), and nodes that
do work are closer to leaves (less percolation needed).
```

**Time Complexity Summary**

| Operation   | Time Complexity |
| ----------- | --------------- |
| Get Min/Max | O(1)            |
| Push        | O(log n)        |
| Pop         | O(log n)        |
| Heapify     | O(n)            |

**Interview narrative**
"To build a heap from an array, I can push elements one-by-one for O(n log n), or use heapify
for O(n). Heapify starts from the first non-leaf node (n/2) and percolates down backwards to
the root. We skip leaf nodes since they can't percolate. The math works out to O(n) because
most nodes are leaves (no work), and nodes that do work are near leaves (less percolation)."

**Full runnable code**
See `code/08_heap/heap.py`.

---

