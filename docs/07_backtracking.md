
### 22) Tree Maze (Backtracking)

**Concept in plain English**
Backtracking tries all possible solutions and backtracks when hitting a dead-end. Like
being trapped in a maze: try all paths, backtrack from dead-ends, find the correct path.
It overlaps with DFS but emphasizes constraint checking and undoing choices.

**Visual: Maze analogy**

```
Maze:
    🚪 START
    |
    ├─→ 🟢 Path A → ❌ Dead-end → Backtrack
    |
    └─→ 🔵 Path B → ✅ EXIT

Backtracking process:
1. Try Path A → Hit dead-end
2. Backtrack to START
3. Try Path B → Found exit!
```

**Motivation: Path Sum Problem**

Given a binary tree, determine if there exists a path from root to leaf without any
node having value 0. Return true if such a path exists, false otherwise.

**Visual: Valid path exists**

```
Tree: [4, 0, 1, null, 7, 2, 0]
        🔴 4
       /   \
    ❌ 0   🔵 1
         /   \
      🟢 7   🔴 2
              \
            ❌ 0

Valid path: 4 → 1 → 2 ✓
(No zeros in path)

Invalid paths:
- 4 → 0 ❌ (contains 0)
- 4 → 1 → 7 → ... (but 7 has no valid children)
- 4 → 1 → 2 → 0 ❌ (contains 0)
```

**Visual: No valid path exists**

```
Tree: [4, 0, 1, null, 0, 2, 0]
        🔴 4
       /   \
    ❌ 0   🔵 1
         /   \
      ❌ 0   🔴 2
              \
            ❌ 0

All paths contain 0:
- 4 → 0 ❌
- 4 → 1 → 0 ❌
- 4 → 1 → 2 → 0 ❌

Result: False (no valid path)
```

**Algorithm: Basic version (return true/false)**

**Visual: Decision tree**

```
At each node:
1. Check constraint: Is node.val == 0? → Return False
2. Base case: Is leaf? → Return True (valid path found!)
3. Try left subtree
4. If left returns True → Return True
5. Try right subtree
6. If right returns True → Return True
7. Both failed → Return False
```

**Key insight**
If a solution exists, it's in either the left or right subtree. Try left first, if it
succeeds return true. Otherwise try right. If both fail, backtrack (return false).

**Code snippet: Basic version**

```python
def canReachLeaf(root):
    """
    Check if valid path exists (no zeros) from root to leaf.

    Algorithm:
    1. Base case: If root is None or root.val == 0 → False
    2. Base case: If leaf node → True (valid path!)
    3. Try left subtree → if True, return True
    4. Try right subtree → if True, return True
    5. Both failed → return False
    """
    if not root or root.val == 0:
        return False  # Constraint violation or empty tree

    if not root.left and not root.right:
        return True  # Leaf node reached - valid path!

    # Try left subtree first
    if canReachLeaf(root.left):
        return True

    # Try right subtree
    if canReachLeaf(root.right):
        return True

    # Both subtrees failed
    return False
```

**Building the Path**

Now let's also build the actual path if it exists. We pass a `path` list to store
nodes in the valid path.

**Visual: Building path step-by-step**

```
Tree: [4, 0, 1, null, 7, 3, 2, null, null, null, 0]
        🔴 4
       /   \
    ❌ 0   🔵 1
         /   \
      🟢 7   🔴 3
              / \
          🟡 2  ❌ 0

Step 1: Add 4 → path = [4]
Step 2: Try left (0) → Invalid, backtrack
Step 3: Try right (1) → Valid, add 1 → path = [4, 1]
Step 4: Try 1's left (7) → Valid, add 7 → path = [4, 1, 7]
Step 5: 7 is leaf but no valid path → Remove 7 → path = [4, 1]
Step 6: Try 1's right (3) → Valid, add 3 → path = [4, 1, 3]
Step 7: Try 3's left (2) → Valid, add 2 → path = [4, 1, 3, 2]
Step 8: 2 is leaf → Found valid path! Return True
Step 9: Backtrack, remove 3 → path = [4, 1, 3] (but we already returned)

Final path: [4, 1, 2] ✓
```

**Visual: Backtracking with path**

```
Current path: [4, 1, 3]
              ↓
Try 3's left (2):
  - Add 2 → [4, 1, 3, 2]
  - 2 is leaf → Found! Return True ✓

If 2 wasn't valid:
  - Remove 2 → [4, 1, 3] (backtrack)
  - Try 3's right (0):
    - Invalid → Remove 3 → [4, 1] (backtrack)
    - Continue exploring...
```

**Key insight: Undo (pop) when backtracking**
When a path doesn't lead to a solution, we must remove the node from our path list
before trying another branch. This is the "undo" step in backtracking.

**Code snippet: Building path**

```python
def leafPath(root, path):
    """
    Find valid path (no zeros) and build the path list.

    Algorithm:
    1. Check constraint: If root is None or root.val == 0 → False
    2. Add current node to path
    3. Base case: If leaf → True (valid path found!)
    4. Try left subtree → if True, return True
    5. Try right subtree → if True, return True
    6. Backtrack: Remove current node from path (pop)
    7. Return False (no valid path in this branch)
    """
    if not root or root.val == 0:
        return False  # Constraint violation

    path.append(root.val)  # Add current node to path

    if not root.left and not root.right:
        return True  # Leaf reached - valid path!

    # Try left subtree
    if leafPath(root.left, path):
        return True

    # Try right subtree
    if leafPath(root.right, path):
        return True

    # Backtrack: remove current node (undo choice)
    path.pop()
    return False
```

**Visual: Why pop is needed**

```
Path so far: [4, 1, 3]
Current node: 3

Try 3's left (2):
  path = [4, 1, 3, 2]
  Found leaf! → Return True ✓
  (Path stays as [4, 1, 3, 2] - but actually we'd clean up)

If 2 wasn't valid:
  path = [4, 1, 3, 2]
  Backtrack: path.pop() → [4, 1, 3]
  Try 3's right (0):
    Invalid → Backtrack: path.pop() → [4, 1]
  Continue with other branches...
```

**Time and space**

- **Time**: O(n) - visit every node in worst case
- **Space**: O(h) where h is height
  - Recursion stack: O(h)
  - Path list: O(h) maximum (one path from root to leaf)

**Interview narrative**
"Backtracking tries all possible solutions and backtracks from dead-ends. For this tree
problem, I check constraints at each node (no zeros), try left subtree first, then right.
If a path works, return true. If not, backtrack by removing the node from the path and
trying other branches. Time is O(n) to visit all nodes, space is O(h) for recursion and
the path list."

**Closing notes**
Backtracking applies beyond trees. We'll see it in subsets, permutations, and
combination problems. The pattern: try a choice, explore recursively, undo (backtrack)
if it doesn't work.

**Full runnable code**
See `code/07_backtracking/backtracking.py`.

---

