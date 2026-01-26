
### 17) Binary Trees

**Concept in plain English**
Similar to linked lists, binary trees use nodes and pointers. But instead of connecting
nodes in a straight line, binary trees connect nodes hierarchically with left and right
child pointers. The first node is called the root, and we draw pointers downward.

**Visual: Binary tree structure**

```
        🔴 1 (Root)
       /   \
    🟢 2   🔵 3
     / \   / \
  🟡 4 ⚪ 5 🟣 6
   /     \
⚪ 7     ⚫ 8

🔴 = Root node (no parent)
🟢🔵 = Children of root
🟡⚪🟣 = Grandchildren
⚪⚫ = Leaf nodes (no children)
```

**Visual: TreeNode class**

```python
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None   # Left child pointer
        self.right = None  # Right child pointer
```

**Key properties**

- **At most 2 children**: Each node has left and/or right child (or neither)
- **No cycles**: Pointers only go downward (unlike linked lists)
- **Connected**: All nodes reachable from root
- **Undirected graph**: Mathematically, a tree is a connected, undirected graph with no cycles
- **Guaranteed leaves**: Leaf nodes always exist (nodes with no children)

**Visual: Tree vs Linked List**

```
Linked List:  1 → 2 → 3 → 4 → 5
              Linear, can have cycles

Binary Tree:     1
                / \
               2   3
              / \ / \
             4  5 6  7
             Hierarchical, no cycles!
```

**Properties and Terminology**

**Root Node**
The highest node in the tree with no parent. All nodes can be reached from the root.

```
        🔴 Root
       /   \
    🟢 2   🔵 3
     / \   / \
  🟡 4 ⚪ 5 🟣 6

🔴 = Root (no parent, top of tree)
```

**Leaf Nodes**
Nodes with no children. Found at the last level, but can exist on other levels too.

```
        🔴 1
       /   \
    🟢 2   🔵 3
     / \   / \
  🟡 4 ⚪ 5 🟣 6
   /     \
⚪ 7     ⚫ 8

⚪⚫ = Leaf nodes (4, 5, 7, 8 have no children)
```

**Children**
The left child and right child of a node.

```
        🔴 1
       /   \
    🟢 2   🔵 3
     ↑     ↑
  Left  Right
  child child
  of 1  of 1
```

**Height**
Distance from root to the lowest leaf node. Can be counted by nodes or edges.

```
        🔴 1  (Level 0)
       /   \
    🟢 2   🔵 3  (Level 1)
     / \   / \
  🟡 4 ⚪ 5 🟣 6  (Level 2)
   /     \
⚪ 7     ⚫ 8  (Level 3)

Height by nodes: 4 (1→2→4→7)
Height by edges: 3 (3 edges in longest path)

Note: Number of edges = n - 1 (where n = number of nodes)
```

**Depth**
Distance from a node up to the root (including the node itself).

```
        🔴 1  (Depth = 1)
       /   \
    🟢 2   🔵 3  (Depth = 2)
     / \   / \
  🟡 4 ⚪ 5 🟣 6  (Depth = 3)
   /     \
⚪ 7     ⚫ 8  (Depth = 4)

Depth increases as we go down the tree.
Root has depth = 1 (or 0 if counting from 0).
```

**Ancestor**
A node connected to all nodes below it. The root is ancestor to all nodes.

```
        🔴 1 (Ancestor of all)
       /   \
    🟢 2   🔵 3
     / \   / \
  🟡 4 ⚪ 5 🟣 6

🔴 1 is ancestor of: 2, 3, 4, 5, 6
🟢 2 is ancestor of: 4, 5
🔵 3 is ancestor of: 6
```

**Descendant**
A node that is a child or child of a descendant. All nodes below a node are its descendants.

```
        🔴 1
       /   \
    🟢 2   🔵 3
     / \   / \
  🟡 4 ⚪ 5 🟣 6

Descendants of 🔴 1: 2, 3, 4, 5, 6
Descendants of 🟢 2: 4, 5
Descendants of 🔵 3: 6
```

**Visual: Non-leaf vs Leaf nodes**

```
        🔴 1 (Non-leaf - has children)
       /   \
    🟢 2   🔵 3 (Non-leaf - has children)
     / \   / \
  🟡 4 ⚪ 5 🟣 6
   /     \
⚪ 7     ⚫ 8 (Leaf - no children)

Non-leaf nodes: 1, 2, 3, 4, 6 (have at least one child)
Leaf nodes: 5, 7, 8 (have no children)
```

**Interview narrative**
"A binary tree is a hierarchical structure where each node has at most two children:
left and right. The root has no parent, and leaf nodes have no children. Height is
measured from root to lowest leaf, depth from a node to root. Trees are connected
with no cycles, making them perfect for recursive algorithms."

**Time and space**

- Traversal: O(n) - must visit each node once
- Space: O(h) - where h is height (for recursion stack)

**Code snippet**

```python
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None   # Left child pointer
        self.right = None  # Right child pointer
```

**Full runnable code**
See `code/06_trees/binary_tree.py`.

### 18) Binary Search Trees (BST)

**Concept in plain English**
Binary Search Trees are a variation of binary trees with a sorted property: every
node in the left subtree is smaller than the root, and every node in the right subtree
is greater than the root. This property applies recursively to every node.

**Visual: Binary Tree vs Binary Search Tree**

```
Regular Binary Tree:
        🔴 5
       /   \
    🟢 3   🔵 8
     / \   / \
  🟡 1 ⚪ 7 🟣 9
     No ordering property

Binary Search Tree:
        🔴 5
       /   \
    🟢 3   🔵 8
     / \   / \
  🟡 1 ⚪ 7 🟣 9
     Sorted property: left < node < right
```

**Visual: BST property (recursive)**

```
Valid BST:
        🔴 5
       /   \
    🟢 3   🔵 8
     / \   / \
  🟡 1 ⚪ 7 🟣 9

Property check (recursive):
- Node 5: left subtree (3,1) all < 5 ✓
          right subtree (8,7,9) all > 5 ✓
- Node 3: left subtree (1) all < 3 ✓
          right subtree (4) all > 3 ✓
- Node 8: left subtree (7) all < 8 ✓
          right subtree (9) all > 8 ✓

This property applies to EVERY node!
```

**Motivation: Why use BST?**

**Visual: BST vs Sorted Array**

```
Sorted Array: [1, 3, 5, 7, 9]
- Search: O(log n) ✓
- Insert: O(n) ❌ (must shift elements)
- Delete: O(n) ❌ (must shift elements)

BST:
        🔴 5
       /   \
    🟢 3   🔵 8
     / \   / \
  🟡 1 ⚪ 7 🟣 9
- Search: O(log n) ✓
- Insert: O(log n) ✓ (just add node)
- Delete: O(log n) ✓ (just remove node)

BST allows O(log n) insert/delete, unlike arrays!
```

**BST Search Algorithm**

**Visual: Search process**

```
Tree: [2, 1, 3, null, null, null, 4]
        🔴 2
       /   \
    🟢 1   🔵 3
              \
            🟣 4

Search for target = 3:

Step 1: Compare 3 with root (2)
        3 > 2 → search right subtree
        Eliminate left subtree: 🟢 1 (crossed out)

Step 2: Compare 3 with node (3)
        3 == 3 → Found! ✓

Result: True
```

**Visual: Search when target doesn't exist**

```
Tree: [2, 1, 3, null, null, null, 4]
        🔴 2
       /   \
    🟢 1   🔵 3
              \
            🟣 4

Search for target = 5:

Step 1: Compare 5 with root (2)
        5 > 2 → search right subtree

Step 2: Compare 5 with node (3)
        5 > 3 → search right subtree

Step 3: Compare 5 with node (4)
        5 > 4 → search right subtree

Step 4: Reached null → target not found
        Return False ❌
```

**Key insight**
BST search is like binary search on a sorted array, but we navigate a tree structure
instead. At each step, we compare and eliminate half the remaining nodes.

**Interview narrative**
"A BST has a sorted property: left subtree < node < right subtree, applied recursively.
This enables O(log n) search by comparing and eliminating half the tree each step, just
like binary search. BSTs are preferred over sorted arrays because insert/delete are
also O(log n), not O(n)."

**Time and space**

- **Balanced BST**: O(log n) - height is log n, eliminate half each step
- **Skewed BST**: O(n) - worst case, tree becomes a linked list
- Space: O(h) where h is height (recursion stack)

**Visual: Balanced vs Skewed**

```
Balanced BST (O(log n)):
        🔴 4
       /   \
    🟢 2   🔵 6
     / \   / \
  🟡 1 ⚪ 3 5 🟣 7
  Height: 3, nodes: 7
  log₂(7) ≈ 2.8 ✓

Skewed BST (O(n)):
  🔴 1
   \
    🔵 2
     \
      🟢 3
       \
        🟡 4
  Height: 4, nodes: 4
  Degrades to O(n) ❌
```

**Code snippet**

```python
def search(root, target):
    """
    Search for target in BST using recursion.

    Algorithm:
    1. Base case: If root is None, return False
    2. If target > root.val, search right subtree
    3. If target < root.val, search left subtree
    4. If target == root.val, return True
    """
    if not root:
        return False  # Base case: target not found

    if target > root.val:
        return search(root.right, target)  # Search right (larger values)
    elif target < root.val:
        return search(root.left, target)   # Search left (smaller values)
    else:
        return True  # Base case: target found
```

**BST Insertion**

**Concept in plain English**
Insert a new node while maintaining the BST property. Traverse to find the correct
position (like search), then add the node as a leaf. This is O(log n) vs O(n) for
sorted arrays.

**Visual: Insertion process**

```
Initial BST: [4]
        🔴 4

Insert 6: [4, null, 6]
        🔴 4
            \
          🔵 6

Insert 5: [4, null, 6, 5, null]
        🔴 4
            \
          🔵 6
          /
      🟢 5

Step-by-step for inserting 5:
1. Compare 5 with 4 → 5 > 4 → go right
2. Compare 5 with 6 → 5 < 6 → go left
3. Reached null → insert 5 here ✓
```

**Visual: Insertion always adds as leaf**

```
Before:        🔴 4
                  \
                🔵 6

Insert 5:      🔴 4
                  \
                🔵 6
                /
            🟢 5 (new leaf)

We always insert at a leaf position to maintain BST property!
```

**Key insight**
Insertion always adds the new node as a leaf. We traverse until we find a null
position, then create a new node there. This maintains the BST property.

**Code snippet**

```python
def insert(root, val):
    """
    Insert new node and return root of BST.

    Algorithm:
    1. If root is None, create new node (base case)
    2. If val > root.val, insert into right subtree
    3. If val < root.val, insert into left subtree
    4. Return root (maintains tree structure)
    """
    if not root:
        return TreeNode(val)  # Base case: add new leaf node

    if val > root.val:
        root.right = insert(root.right, val)  # Insert right
    elif val < root.val:
        root.left = insert(root.left, val)   # Insert left

    return root  # Return current node (maintains structure)
```

**BST Removal**

**Concept in plain English**
Remove a node while maintaining BST property. Two cases: node has 0-1 children
(easy), or node has 2 children (replace with in-order successor).

**Visual: Case 1 - Node with 0 or 1 child**

```
Case 1a: Delete node with 0 children (leaf)
Before:        🔴 3
              /   \
          🟢 2   🔵 4

Delete 2:     🔴 3
                  \
                🔵 4
        (Simply remove the leaf)

Case 1b: Delete node with 1 child
Before:        🔴 3
              /   \
          🟢 2   🔵 4

Delete 3:     🟢 2
                  \
                🔵 4
        (Replace with child)
```

**Visual: Case 2 - Node with 2 children**

```
Before:        🔴 5
              /   \
          🟢 3   🔵 7
         / \     / \
      🟡 2 ⚪ 4 6 🟣 8

Delete 5 (has 2 children):

Step 1: Find in-order successor (leftmost in right subtree)
        Right subtree of 5: [7, 6, 8]
        Leftmost: 6 🟢

Step 2: Replace 5 with 6
        🔴 6 (was 5)
       /   \
   🟢 3   🔵 7
  / \     / \
🟡 2 ⚪ 4 null 🟣 8

Step 3: Delete the duplicate 6 from right subtree
        🔴 6
       /   \
   🟢 3   🔵 7
  / \       \
🟡 2 ⚪ 4   🟣 8

In-order successor = smallest value > target
This maintains BST property!
```

**Visual: Finding in-order successor**

```
Target node: 5 🔴
Right subtree:     🔵 7
                  / \
                🟢 6 🟣 8
                /
            ⚪ null

In-order successor = leftmost node in right subtree
Start at 7, go left until null → 6 ✓

Why this works:
- 6 is smallest value > 5
- Replacing 5 with 6 maintains: left < 6 < right
```

**Code snippet**

```python
def min_value_node(root):
    """Find leftmost (minimum) node in subtree."""
    curr = root
    while curr and curr.left:
        curr = curr.left
    return curr

def remove(root, val):
    """
    Remove node with value val and return root of BST.

    Algorithm:
    1. If root is None, return None (not found)
    2. If val > root.val, remove from right subtree
    3. If val < root.val, remove from left subtree
    4. If val == root.val (found node to delete):
       a. Case 1: 0 or 1 child → replace with child (or None)
       b. Case 2: 2 children → replace with in-order successor
    """
    if not root:
        return None

    if val > root.val:
        root.right = remove(root.right, val)
    elif val < root.val:
        root.left = remove(root.left, val)
    else:
        # Found node to delete
        if not root.left:
            return root.right  # Case 1a: 0 children, or only right child
        elif not root.right:
            return root.left   # Case 1b: Only left child
        else:
            # Case 2: 2 children
            min_node = min_value_node(root.right)  # Find successor
            root.val = min_node.val                # Replace value
            root.right = remove(root.right, min_node.val)  # Delete duplicate

    return root
```

**Time and space**

- **Time**: O(log n) balanced, O(n) worst (skewed tree)
- **Space**: O(log n) balanced, O(n) worst (recursion stack)

**Interview narrative**
"To insert, I traverse like search until finding a null position, then add the node
as a leaf - O(log n). For removal, if the node has 0-1 children, I replace it with
its child. If it has 2 children, I replace it with its in-order successor (leftmost
in right subtree), then delete the duplicate. This maintains BST property."

**Full runnable code**
See `code/06_trees/binary_tree.py`.

### 19) Depth-First Search (DFS) - Tree Traversals

**Concept in plain English**
Depth-First Search goes as deep as possible before backtracking. Pick a direction
(left), follow pointers down until null, then backtrack to parent and go right.
Repeat until all nodes visited. Best implemented with recursion.

**Visual: DFS concept**

```
        🔴 4
       /   \
    🟢 3   🔵 6
     / \   / \
  🟡 2 ⚪ 5 🟣 7

DFS Process:
1. Start at root (4) 🔴
2. Go left → 3 🟢
3. Go left → 2 🟡 (can't go further)
4. Backtrack to 3, go right → null
5. Backtrack to 4, go right → 6 🔵
6. Go left → 5 ⚪
7. Backtrack to 6, go right → 7 🟣

We go DEEP before backtracking!
```

**Three DFS Traversal Methods**

**1. Inorder Traversal (Left → Root → Right)**

**Concept**
Recursively visit left subtree, then parent, then right subtree.

**Visual: Inorder traversal**

```
Tree:        🔴 4
            /   \
        🟢 3   🔵 6
         / \   / \
      🟡 2 ⚪ 5 🟣 7

Visit order (numbers show sequence):
        🔴 4 (4)
       /   \
    🟢 3   🔵 6 (6)
     / \   / \
  🟡 2 ⚪ 5 🟣 7
 (1) (2) (3) (5) (7)

Result: [2, 3, 4, 5, 6, 7] ✓ (sorted!)

Process:
1. Go left to 3 → go left to 2 → visit 2 (1)
2. Backtrack to 3 → visit 3 (2)
3. Backtrack to 4 → visit 4 (3)
4. Go right to 6 → go left to 5 → visit 5 (4)
5. Backtrack to 6 → visit 6 (5)
6. Go right to 7 → visit 7 (6)
```

**Key insight for BST**
Inorder traversal gives sorted order for BSTs! Because left < root < right, visiting
in left-root-right order naturally produces sorted sequence.

**Code snippet**

```python
def inorder(root):
    """
    Inorder: Left → Root → Right

    For BST: Returns nodes in sorted order!
    """
    if not root:
        return

    inorder(root.left)   # Visit left subtree first
    print(root.val)      # Visit root
    inorder(root.right)  # Visit right subtree last
```

**2. Preorder Traversal (Root → Left → Right)**

**Concept**
Visit parent first, then left subtree, then right subtree.

**Visual: Preorder traversal**

```
Tree:        🔴 4 (1)
            /   \
        🟢 3   🔵 6 (4)
         / \   / \
      🟡 2 ⚪ 5 🟣 7
     (2) (3) (5) (6) (7)

Result: [4, 3, 2, 6, 5, 7]

Process:
1. Visit root 4 (1)
2. Go left → visit 3 (2)
3. Go left → visit 2 (3)
4. Backtrack, go right → null
5. Backtrack to 4, go right → visit 6 (4)
6. Go left → visit 5 (5)
7. Backtrack, go right → visit 7 (6)
```

**Code snippet**

```python
def preorder(root):
    """
    Preorder: Root → Left → Right

    Useful for: Copying trees, prefix notation
    """
    if not root:
        return

    print(root.val)      # Visit root first
    preorder(root.left)  # Then left subtree
    preorder(root.right) # Then right subtree
```

**3. Postorder Traversal (Left → Right → Root)**

**Concept**
Visit left subtree, then right subtree, then parent last.

**Visual: Postorder traversal**

```
Tree:        🔴 4 (6)
            /   \
        🟢 3   🔵 6 (5)
         / \   / \
      🟡 2 ⚪ 5 🟣 7
     (1) (2) (4) (3) (7)

Result: [2, 3, 5, 7, 6, 4]

Process:
1. Go left to 3 → go left to 2 → visit 2 (1)
2. Backtrack to 3 → visit 3 (2)
3. Backtrack to 4 → go right to 6
4. Go left to 5 → visit 5 (3)
5. Backtrack to 6 → go right to 7 → visit 7 (4)
6. Backtrack to 6 → visit 6 (5)
7. Backtrack to 4 → visit 4 (6)
```

**Code snippet**

```python
def postorder(root):
    """
    Postorder: Left → Right → Root

    Useful for: Deleting trees, postfix notation, calculating expressions
    """
    if not root:
        return

    postorder(root.left)  # Visit left subtree first
    postorder(root.right) # Then right subtree
    print(root.val)       # Visit root last
```

**Visual: Comparison of all three**

```
Tree:        🔴 4
            /   \
        🟢 3   🔵 6
         / \   / \
      🟡 2 ⚪ 5 🟣 7

Inorder:   [2, 3, 4, 5, 6, 7] ← Sorted for BST!
Preorder:  [4, 3, 2, 6, 5, 7] ← Root first
Postorder: [2, 3, 5, 7, 6, 4] ← Root last
```

**Time and space**

- **Time**: O(n) - must visit every node, regardless of tree height
- **Space**: O(h) where h is height
  - Balanced tree: O(log n)
  - Skewed tree: O(n)

**Interview narrative**
"DFS traverses trees by going deep before backtracking. There are three orders:
inorder (left-root-right) gives sorted order for BSTs, preorder (root-left-right)
processes root first, and postorder (left-right-root) processes root last. All use
recursion naturally and visit each node once, giving O(n) time."

**Full runnable code**
See `code/06_trees/binary_tree.py`.

---

### 20) Breadth-First Search (BFS)

**Concept in plain English**
BFS prioritizes breadth - visit all nodes on one level before moving to the next.
Also called level-order traversal for trees. Implemented iteratively using a queue.

**Visual: DFS vs BFS**

```
Tree:        🔴 4
            /   \
        🟢 3   🔵 6
         / \   / \
      🟡 2 ⚪ 5 🟣 7

DFS (goes deep):     BFS (goes level by level):
4 → 3 → 2 → ...     4 (level 0)
                    3 → 6 (level 1)
                    2 → 5 → 5 → 7 (level 2)
```

**Visual: BFS process with queue**

```
Tree:        🔴 4
            /   \
        🟢 3   🔵 6
         / \   / \
      🟡 2 ⚪ 5 🟣 7

Level 0:
  Queue: [4] 🔴
  Process: 4
  Add children: [3, 6] 🟢🔵

Level 1:
  Queue: [3, 6] 🟢🔵
  Process: 3, add children → [6, 2, 5] 🔵🟡⚪
  Process: 6, add children → [2, 5, 5, 7] 🟡⚪⚪🟣

Level 2:
  Queue: [2, 5, 5, 7] 🟡⚪⚪🟣
  Process all (no children to add)

Result: [4, 3, 6, 2, 5, 5, 7] (level by level)
```

**Visual: Queue state at each level**

```
Initial: Queue = [4] 🔴
         Level 0

After level 0: Queue = [3, 6] 🟢🔵
              Level 1

After level 1: Queue = [2, 5, 5, 7] 🟡⚪⚪🟣
              Level 2

After level 2: Queue = [] (empty, done!)
```

**Key insight**
BFS uses a queue (FIFO) to process nodes level by level. We enqueue children as
we process parents, ensuring we visit all nodes at one level before the next.

**Interview narrative**
"BFS visits nodes level by level using a queue. I enqueue the root, then while the
queue isn't empty, I process all nodes at the current level and enqueue their children.
This gives level-order traversal. Time is O(n) to visit all nodes, space is O(n)
for the queue which can hold up to half the tree (last level)."

**Time and space**

- **Time**: O(n) - visit every node exactly once
- **Space**: O(n) - queue stores entire level, worst case last level is ~n/2 nodes

**Code snippet**

```python
from collections import deque

def bfs(root):
    """
    Breadth-First Search (Level-Order Traversal).

    Algorithm:
    1. Enqueue root
    2. While queue not empty:
       a. Process all nodes at current level
       b. Enqueue children (left, then right)
       c. Move to next level
    """
    queue = deque()

    if root:
        queue.append(root)  # Start with root

    level = 0
    while queue:
        print(f"Level {level}:")
        level_size = len(queue)  # Process all nodes at current level

        for _ in range(level_size):
            curr = queue.popleft()  # Remove from head (FIFO)
            print(curr.val)

            # Add children to tail (for next level)
            if curr.left:
                queue.append(curr.left)
            if curr.right:
                queue.append(curr.right)

        level += 1
```

**Visual: Why queue works**

```
Queue (FIFO): [head] ... [tail]
              ↑          ↑
            Remove    Add

Level 0: Add 4 → [4]
         Process 4, add children → [3, 6]

Level 1: Process 3 → [6]
         Add 3's children → [6, 2, 5]
         Process 6 → [2, 5]
         Add 6's children → [2, 5, 5, 7]

Level 2: Process all → []

FIFO ensures we process level by level!
```

**Full runnable code**
See `code/06_trees/binary_tree.py`.

---

### 21) BST Sets and Maps

**Concept in plain English**
Sets and Maps are interfaces that can be implemented using BSTs. This gives O(log n) time
for insertion, deletion, and search operations. Sets store unique values in sorted order
(TreeSet). Maps store key-value pairs sorted by key (TreeMap).

**Visual: Set vs Map**

```
TreeSet (unique values, sorted):
        🔴 "Alice"
       /   \
  🟢 "Brad"  🔵 "Collin"

Values: {"Alice", "Brad", "Collin"}
- Unique: No duplicates ✓
- Sorted: Alphabetically ordered ✓

TreeMap (key-value pairs, sorted by key):
        🔴 "Alice" → 123
       /   \
  🟢 "Brad" → 345  🔵 "Collin" → 678

Mapping: {"Alice": 123, "Brad": 345, "Collin": 678}
- Keys: Sorted alphabetically ✓
- Values: Can be any type (phone numbers, objects, etc.)
```

**Visual: Phone book example**

```
Phone Book as TreeSet (names only):
        🔴 "Alice"
       /   \
  🟢 "Brad"  🔵 "Collin"

Phone Book as TreeMap (names → phone numbers):
        🔴 "Alice" → 123
       /   \
  🟢 "Brad" → 345  🔵 "Collin" → 678

Operations:
- Search "Brad": O(log n) - traverse tree
- Insert "David": O(log n) - add as leaf
- Delete "Alice": O(log n) - remove node
```

**Key insight: Why use BST?**

**Visual: BST vs Dynamic Array**

```
Dynamic Array for phone book:
["Alice", "Brad", "Collin"]
- Search: O(n) - must check each element ❌
- Insert: O(n) - must shift elements ❌
- Delete: O(n) - must shift elements ❌

BST (TreeSet/TreeMap):
        🔴 "Alice"
       /   \
  🟢 "Brad"  🔵 "Collin"
- Search: O(log n) - binary search ✓
- Insert: O(log n) - add leaf ✓
- Delete: O(log n) - remove node ✓
```

**Sets (TreeSet)**

**Concept in plain English**
A Set ensures unique values. When implemented with a BST, values are automatically
sorted. Perfect for maintaining a sorted collection of unique items.

**Visual: TreeSet operations**

```
Initial TreeSet: {}
        (empty)

Insert "Collin": {"Collin"}
        🔴 "Collin"

Insert "Alice": {"Alice", "Collin"}
        🔴 "Collin"
       /
  🟢 "Alice"

Insert "Brad": {"Alice", "Brad", "Collin"}
        🔴 "Collin"
       /
  🟢 "Alice"
       \
    🔵 "Brad"

Try insert "Alice" again: {"Alice", "Brad", "Collin"}
        (no change - duplicates not allowed!)
```

**Maps (TreeMap)**

**Concept in plain English**
A Map stores key-value pairs. When implemented with a BST, keys are sorted. Values
can be any type (numbers, objects, etc.). Only keys need to be comparable.

**Visual: TreeMap operations**

```
Initial TreeMap: {}
        (empty)

Insert ("Collin", 678): {"Collin": 678}
        🔴 "Collin" → 678

Insert ("Alice", 123): {"Alice": 123, "Collin": 678}
        🔴 "Collin" → 678
       /
  🟢 "Alice" → 123

Insert ("Brad", 345): {"Alice": 123, "Brad": 345, "Collin": 678}
        🔴 "Collin" → 678
       /
  🟢 "Alice" → 123
       \
    🔵 "Brad" → 345

Search "Brad": Returns 345 ✓
Update "Brad" to 999: {"Alice": 123, "Brad": 999, "Collin": 678}
        🔴 "Collin" → 678
       /
  🟢 "Alice" → 123
       \
    🔵 "Brad" → 999 (updated!)
```

**Visual: Key requirement**

```
TreeMap requires comparable keys:

✅ Valid keys:
- Strings: "Alice", "Brad", "Collin"
- Numbers: 1, 2, 3
- Dates: 2024-01-01, 2024-01-02

❌ Invalid keys:
- Objects without comparison (unless custom comparator)
- Unordered types

Values can be ANYTHING:
- Numbers: 123, 345, 678
- Objects: Person, Address, etc.
- Lists, arrays, other data structures
```

**Time and space**

- **Time**: O(log n) for all operations (search, insert, delete)
  - Balanced BST: O(log n)
  - Skewed BST: O(n) worst case
- **Space**: O(n) to store n key-value pairs

**Interview narrative**
"Sets and Maps can be implemented using BSTs to get O(log n) operations. A TreeSet
stores unique values in sorted order. A TreeMap stores key-value pairs sorted by key.
Both leverage the BST property: left < node < right, giving efficient search/insert/delete.
The key must be comparable, but values can be any type."

**Implementation in different languages**

**Python**

```python
from sortedcontainers import SortedDict

# TreeMap
treemap = SortedDict({'c': 3, 'a': 1, 'b': 2})
# Keys automatically sorted: {'a': 1, 'b': 2, 'c': 3}

# TreeSet (use SortedList or SortedSet)
from sortedcontainers import SortedSet
treeset = SortedSet(['c', 'a', 'b'])
# Values automatically sorted: SortedSet(['a', 'b', 'c'])
```

**Java**

```java
// TreeMap
TreeMap<String, Integer> treeMap = new TreeMap<>();
treeMap.put("Alice", 123);
treeMap.put("Brad", 345);
treeMap.put("Collin", 678);

// TreeSet
TreeSet<String> treeSet = new TreeSet<>();
treeSet.add("Alice");
treeSet.add("Brad");
treeSet.add("Collin");
```

**C++**

```cpp
// TreeMap (std::map)
map<string, int> treeMap;
treeMap["Alice"] = 123;
treeMap["Brad"] = 345;
treeMap["Collin"] = 678;

// TreeSet (std::set)
set<string> treeSet;
treeSet.insert("Alice");
treeSet.insert("Brad");
treeSet.insert("Collin");
```

**JavaScript**

```javascript
// TreeMap (requires external library)
const TreeMap = require('treemap-js')
let map = new TreeMap()
map.set('Alice', 123)
map.set('Brad', 345)
map.set('Collin', 678)
```

**Closing notes**
BSTs are one way to implement Sets and Maps. Hashing (HashSet, HashMap) is another
approach we'll see later, offering O(1) average time but without sorted order.

**Visual: BST vs Hash implementation**

```
BST (TreeSet/TreeMap):
- Sorted: Keys in order ✓
- Time: O(log n) operations
- Space: O(n)
- Use when: Need sorted order

Hash (HashSet/HashMap):
- Unsorted: Keys in random order ❌
- Time: O(1) average operations ✓
- Space: O(n)
- Use when: Don't need sorted order, want faster operations
```

**Full runnable code**
See `code/06_trees/binary_tree.py` for BST operations that form the basis of TreeSet/TreeMap.

---

## Phase 5: Advanced Topics

