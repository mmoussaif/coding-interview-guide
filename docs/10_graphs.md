
### 25) Introduction to Graphs

**Concept in plain English**
A graph is a data structure with nodes (vertices) connected by edges (pointers). Unlike trees,
graphs have no restrictions on connections - nodes can connect to any number of other nodes,
and edges can form cycles. We've seen graphs before: trees and linked lists are special cases
of directed graphs.

**Visual: What is a Graph?**

```
Graph example:
    🔴 A
   /   \
🟢 B   🔵 C
   \   /
    🟡 D

Vertices: A, B, C, D
Edges: A→B, A→C, B→D, C→D

No restrictions:
- Can have cycles ✓
- Variable number of edges per node ✓
- Can be disconnected ✓
```

**Graph Terminology**

- **Vertices (V)**: Nodes in the graph
- **Edges (E)**: Connections between vertices
- **Complete Graph**: Graph with V vertices and V² edges (every vertex connected to every other)

**Visual: Complete Graph**

```
Complete graph with 3 vertices:
    🔴 A
   / | \
  /  |  \
🟢 B---🔵 C

Vertices: 3 (A, B, C)
Edges: 6 (A→B, A→C, B→A, B→C, C→A, C→B)
Maximum edges: V² = 9 (if self-loops allowed)
```

**Key insight**
Maximum edges: E ≤ V² (assuming no duplicates). Each vertex can connect to every other vertex
(including itself in some cases).

**Directed vs Undirected**

**Visual: Directed vs Undirected**

```
Directed Graph (edges have direction):
    🔴 A → 🟢 B
    ↓       ↑
    🔵 C ← 🟡 D

A→B exists, but B→A may not
Edges are one-way

Undirected Graph (edges are bidirectional):
    🔴 A — 🟢 B
    |       |
    🔵 C — 🟡 D

A—B means A↔B (both directions)
Edges are two-way
```

**Key insight**

- **Directed**: Edges have direction (A→B ≠ B→A)
- **Undirected**: Edges are bidirectional (A—B = A↔B)
- Trees and linked lists are directed graphs (parent→child, prev→next)

**Graph Representations**

Graphs can be represented in three common ways:

**1. Matrix (2D Grid)**

**Visual: Matrix Representation**

```
Matrix:
grid = [[0, 0, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [0, 1, 0, 0]]

Rows and columns represent positions.
0s are vertices, can move up/down/left/right.
Connected 0s form connected components (graph).

Space: O(n * m) where n=rows, m=columns
```

**Code snippet: Matrix**

```python
grid = [[0, 0, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [0, 1, 0, 0]]

# Access element at row 1, column 0
value = grid[1][0]  # Returns 1

# Traverse: can move up, down, left, right
# Connected 0s form a graph
```

**2. Adjacency Matrix**

**Visual: Adjacency Matrix**

```
adjMatrix = [[0, 0, 0, 0],
             [1, 1, 0, 0],
             [0, 0, 0, 1],
             [0, 1, 0, 0]]

Index represents vertex:
- adjMatrix[0] = vertex 0
- adjMatrix[1] = vertex 1
- etc.

adjMatrix[v1][v2] = 1 means edge exists from v1→v2
adjMatrix[v1][v2] = 0 means no edge from v1→v2

Example:
adjMatrix[1][2] = 0 → No edge 1→2
adjMatrix[2][3] = 1 → Edge exists 2→3
```

**Visual: Adjacency Matrix Graph**

```
Graph represented:
    0 → 1 (no, adjMatrix[0][1] = 0)
    1 → 0 (yes, adjMatrix[1][0] = 1)
    1 → 1 (yes, adjMatrix[1][1] = 1, self-loop)
    2 → 3 (yes, adjMatrix[2][3] = 1)
    3 → 1 (yes, adjMatrix[3][1] = 1)
```

**Key insight**
Adjacency matrix uses O(V²) space - wasteful if graph has few edges. Good for dense graphs
(many edges), bad for sparse graphs (few edges).

**Code snippet: Adjacency Matrix**

```python
adjMatrix = [[0, 0, 0, 0],
             [1, 1, 0, 0],
             [0, 0, 0, 1],
             [0, 1, 0, 0]]

# Check if edge exists from vertex 1 to vertex 2
if adjMatrix[1][2] == 1:
    print("Edge exists from 1 to 2")
else:
    print("No edge from 1 to 2")

# Space: O(V²) - square matrix
```

**3. Adjacency List**

**Visual: Adjacency List**

```
Graph:
    🔴 A → 🟢 B
    ↓       ↓
    🔵 C   🟡 D

Adjacency List:
A: [B, C]
B: [D]
C: []
D: []

Each vertex stores list of neighbors.
Only stores edges that exist!
```

**Key insight**
Adjacency list is space-efficient: O(V + E). Only stores edges that exist, perfect for sparse
graphs. Most common representation in interviews.

**Code snippet: Adjacency List**

```python
class GraphNode:
    """Node in a graph with list of neighbors."""
    def __init__(self, val):
        self.val = val
        self.neighbors = []  # List of adjacent vertices

# Create graph
A = GraphNode("A")
B = GraphNode("B")
C = GraphNode("C")
D = GraphNode("D")

# Add edges
A.neighbors = [B, C]  # A → B, A → C
B.neighbors = [D]     # B → D
C.neighbors = []      # C has no neighbors
D.neighbors = []      # D has no neighbors

# Space: O(V + E) - vertices + edges
```

**Comparison: Adjacency Matrix vs Adjacency List**

| Aspect         | Adjacency Matrix | Adjacency List |
| -------------- | ---------------- | -------------- |
| Space          | O(V²)            | O(V + E)       |
| Check edge     | O(1)             | O(degree)      |
| List neighbors | O(V)             | O(degree)      |
| Best for       | Dense graphs     | Sparse graphs  |

**Time and space**

- **Matrix**: O(n \* m) space for n×m grid
- **Adjacency Matrix**: O(V²) space
- **Adjacency List**: O(V + E) space (most efficient)

**Interview narrative**
"Graphs have vertices connected by edges. They can be directed (one-way) or undirected
(two-way). Common representations: matrix for grid problems, adjacency matrix for dense graphs
(O(V²) space), and adjacency list for sparse graphs (O(V + E) space). Adjacency list is most
common - each vertex stores a list of neighbors, only storing edges that exist."

**Full runnable code**
See `code/10_graphs/graphs.py`.

---

**Matrix DFS (Depth-First Search)**

**Concept in plain English**
We can traverse matrices using DFS, similar to tree traversal. In a matrix, we can move in four
directions (up, down, left, right). We use backtracking to explore all paths, marking visited
cells and unmarking when backtracking. Perfect for problems like counting paths or finding
connected components.

**Visual: Matrix Traversal**

```
Matrix:
grid = [[0, 0, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [0, 1, 0, 0]]

From any cell (r, c), we can move:
- Up: (r-1, c)
- Down: (r+1, c)
- Left: (r, c-1)
- Right: (r, c+1)

0 = valid path, 1 = obstacle
```

**Problem: Count Unique Paths**

Count unique paths from top-left (0,0) to bottom-right (3,3) that:

- Only move along 0s
- Don't visit same cell twice

**Visual: Example Paths**

```
Matrix:
[0, 0, 0, 0]
[1, 1, 0, 0]
[0, 0, 0, 1]
[0, 1, 0, 0]

Path 1:
🔴→→→↓
     ↓
     →→🔴

Path 2:
🔴→→→↓
     ↓
     →→🔴
  (different route)

Total: 2 unique paths
```

**Base Cases**

**1. Invalid Path (return 0)**

- **Out of bounds**: Row or column < 0 or >= matrix size
- **Already visited**: Cell in visited set
- **Obstacle**: Current cell is 1

**Visual: Invalid Cases**

```
Out of bounds:
  r < 0 or r >= ROWS ❌
  c < 0 or c >= COLS ❌

Already visited:
  (r, c) in visit set ❌

Obstacle:
  grid[r][c] == 1 ❌

All return 0 (no valid path)
```

**2. Valid Path Found (return 1)**

- Reached destination: r == ROWS-1 and c == COLS-1

**Visual: Destination Reached**

```
Matrix: 4 rows, 4 columns
Destination: (3, 3)

If r == 3 and c == 3:
  → Found valid path! ✓
  → Return 1
```

**Implementation: Backtracking DFS**

**Visual: DFS Process**

```
Start at (0, 0):
1. Mark (0,0) as visited
2. Try all 4 directions:
   - Down: (1,0) → obstacle (1) ❌
   - Right: (0,1) → valid ✓
     → Recursively explore (0,1)
3. When backtracking:
   - Unmark (0,0) from visited
   - Try other paths
```

**Key insight**
We use backtracking: mark cell as visited, explore recursively, then unmark when backtracking.
This allows exploring all paths from each cell.

**Code snippet: Matrix DFS**

```python
def dfs(grid, r, c, visit):
    """
    Count unique paths from (r,c) to bottom-right using DFS.

    Algorithm:
    1. Check base cases (invalid → return 0, destination → return 1)
    2. Mark current cell as visited
    3. Try all 4 directions recursively
    4. Sum up results from all directions
    5. Unmark current cell (backtrack)
    6. Return total count

    Time: O(4^(n*m)) - exponential, 4 choices at each cell
    Space: O(n*m) - recursion stack + visited set
    """
    ROWS, COLS = len(grid), len(grid[0])

    # Base case 1: Invalid path
    if (min(r, c) < 0 or           # Out of bounds (negative)
        r == ROWS or c == COLS or  # Out of bounds (too large)
        (r, c) in visit or         # Already visited
        grid[r][c] == 1):          # Obstacle
        return 0

    # Base case 2: Reached destination
    if r == ROWS - 1 and c == COLS - 1:
        return 1  # Found valid path!

    # Mark as visited
    visit.add((r, c))

    # Try all 4 directions
    count = 0
    count += dfs(grid, r + 1, c, visit)  # Down
    count += dfs(grid, r - 1, c, visit)  # Up
    count += dfs(grid, r, c + 1, visit)  # Right
    count += dfs(grid, r, c - 1, visit)  # Left

    # Backtrack: unmark current cell
    visit.remove((r, c))

    return count

# Usage
grid = [[0, 0, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [0, 1, 0, 0]]

visit = set()
result = dfs(grid, 0, 0, visit)  # Start from top-left
```

**Visual: Why Use Hash Set?**

```
Visited tracking options:

Option 1: List
  visit = [(0,0), (0,1), (1,1), ...]
  Check: (r,c) in visit → O(n) ❌

Option 2: Hash Set
  visit = {(0,0), (0,1), (1,1), ...}
  Check: (r,c) in visit → O(1) ✓

Option 3: 2D Boolean Array
  visited[r][c] = True/False
  Check: visited[r][c] → O(1) ✓
  But needs O(n*m) space upfront
```

**Visual: Backtracking Process**

```
Path 1 exploration:
(0,0) → (0,1) → (0,2) → (0,3) → (1,3) → (2,3) → (3,3) ✓
Visit set: {(0,0), (0,1), (0,2), (0,3), (1,3), (2,3), (3,3)}
Return 1, backtrack...

Path 2 exploration (after backtracking):
(0,0) → (0,1) → (0,2) → (0,3) → (1,3) → (2,2) → (2,3) → (3,3) ✓
Visit set: {(0,0), (0,1), (0,2), (0,3), (1,3), (2,2), (2,3), (3,3)}
Return 1

Total: 2 paths
```

**Time and space**

- **Time**: O(4^(n\*m)) - exponential
  - At each cell, 4 choices (up, down, left, right)
  - Decision tree with branching factor 4
  - Height = n\*m (worst case)
- **Space**: O(n\*m)
  - Recursion stack: O(n\*m) worst case
  - Visited set: O(n\*m) worst case

**Interview narrative**
"To traverse a matrix with DFS, I move in four directions from each cell. I use a hash set
to track visited cells for O(1) lookup. Base cases: out of bounds, already visited, or
obstacle → return 0. Reached destination → return 1. I mark cells as visited before
recursion, then unmark when backtracking to explore all paths. Time is exponential O(4^(n*m)),
space is O(n*m) for recursion and visited set."

**Full runnable code**
See `code/10_graphs/graphs.py` for matrix DFS implementation.

---

**Matrix BFS (Breadth-First Search)**

**Concept in plain English**
BFS on matrices finds shortest paths efficiently. Unlike DFS (exponential), BFS processes level
by level, guaranteeing the first path found is shortest. Use a queue to process all cells at
current distance before moving to next level. Perfect for shortest path problems.

**Visual: BFS vs DFS for Shortest Path**

```
Matrix:
[0, 0, 0, 0]
[1, 1, 0, 0]
[0, 0, 0, 1]
[0, 1, 0, 0]

DFS: Explores one path completely before backtracking
  → May find longer path first ❌
  → Must explore all paths to find shortest

BFS: Explores level by level
  → First path found is shortest ✓
  → More efficient for shortest path
```

**Problem: Shortest Path Length**

Find length of shortest path from (0,0) to (3,3) that:

- Only moves along 0s
- Can move up, down, left, right

**Visual: BFS Level-by-Level**

```
Level 0: (0,0) - length 0
Level 1: (0,1), (1,0) - length 1
Level 2: (0,2), (2,0) - length 2
Level 3: (0,3), (2,1), (2,2) - length 3
Level 4: (1,2), (2,3) - length 4
Level 5: (3,3) - length 5 ✓ (destination reached!)

Shortest path length: 5
```

**Initial Setup**

**Visual: BFS Setup**

```
1. Get matrix dimensions (ROWS, COLS)
2. Create visited set (hash set for O(1) lookup)
3. Create queue (deque for O(1) operations)
4. Add starting cell (0,0) to queue and visited
5. Initialize length = 0
```

**Code snippet: Initial Setup**

```python
from collections import deque

def bfs(grid):
    ROWS, COLS = len(grid), len(grid[0])
    visit = set()  # Track visited cells
    queue = deque()  # Queue for BFS

    # Start from top-left
    queue.append((0, 0))
    visit.add((0, 0))

    length = 0  # Track path length
```

**BFS Algorithm: Level-by-Level Processing**

**Visual: Processing Each Level**

```
Queue state at each level:

Level 0: [(0,0)]
  Process (0,0) → Add neighbors to queue
  Queue: [(0,1), (1,0)]
  length = 1

Level 1: [(0,1), (1,0)]
  Process (0,1) → Add (0,2)
  Process (1,0) → Blocked (obstacle)
  Queue: [(0,2), (2,0)]
  length = 2

Continue until destination reached...
```

**Key insight**
Process all cells at current level before moving to next. This guarantees shortest path
because we explore in order of distance from start.

**Code snippet: Complete BFS**

```python
def bfs(grid):
    """
    Find shortest path length from (0,0) to bottom-right using BFS.

    Algorithm:
    1. Initialize queue with start cell, mark as visited
    2. Process level by level:
       a. Process all cells at current level
       b. For each cell, check if destination
       c. Add valid neighbors to queue
       d. Mark neighbors as visited immediately
    3. Increment length after each level
    4. Return length when destination reached

    Time: O(n*m) - visit each cell at most once
    Space: O(n*m) - queue + visited set
    """
    ROWS, COLS = len(grid), len(grid[0])
    visit = set()
    queue = deque()
    queue.append((0, 0))
    visit.add((0, 0))

    length = 0

    while queue:
        # Process all cells at current level
        for _ in range(len(queue)):
            r, c = queue.popleft()

            # Check if reached destination
            if r == ROWS - 1 and c == COLS - 1:
                return length  # Shortest path found!

            # Try all 4 directions
            neighbors = [[0, 1], [0, -1], [1, 0], [-1, 0]]  # [right, left, down, up]
            for dr, dc in neighbors:
                new_r, new_c = r + dr, c + dc

                # Check if valid (same checks as DFS)
                if (min(new_r, new_c) < 0 or
                    new_r == ROWS or new_c == COLS or
                    (new_r, new_c) in visit or
                    grid[new_r][new_c] == 1):
                    continue  # Skip invalid cells

                # Add to queue and mark as visited
                queue.append((new_r, new_c))
                visit.add((new_r, new_c))

        length += 1  # Move to next level

    return -1  # No path exists
```

**Visual: Directions Array**

```
neighbors = [[0, 1],   # Right: (r, c+1)
             [0, -1],  # Left:  (r, c-1)
             [1, 0],   # Down:  (r+1, c)
             [-1, 0]]  # Up:    (r-1, c)

For current cell (r, c):
  Right: (r + 0, c + 1) = (r, c+1)
  Left:  (r + 0, c - 1) = (r, c-1)
  Down:  (r + 1, c + 0) = (r+1, c)
  Up:    (r - 1, c + 0) = (r-1, c)
```

**Key insight: Mark visited immediately**
Mark cells as visited when adding to queue, not when processing. This prevents duplicate
entries in queue and improves efficiency.

**Visual: Why Mark Immediately?**

```
Wrong approach (mark when processing):
  Queue: [(0,1), (1,0)]
  Process (0,1) → Add (0,2), (0,0)
  Queue: [(1,0), (0,2), (0,0)] ← Duplicate!
  (0,0) already processed but added again ❌

Correct approach (mark when adding):
  Queue: [(0,1), (1,0)]
  Process (0,1) → Add (0,2) [mark], skip (0,0) [already visited]
  Queue: [(1,0), (0,2)] ← No duplicates ✓
```

**BFS vs DFS for Shortest Path**

| Aspect       | DFS                     | BFS                  |
| ------------ | ----------------------- | -------------------- |
| Path finding | Explores all paths      | Finds shortest first |
| Time         | O(4^(n\*m)) exponential | O(n\*m) linear       |
| Space        | O(n\*m) recursion       | O(n\*m) queue        |
| Best for     | Count paths, explore    | Shortest path        |

**Time and space**

- **Time**: O(n\*m) - visit each cell at most once
  - Unlike DFS, we don't revisit cells
  - Process each cell exactly once
- **Space**: O(n\*m)
  - Queue: O(n\*m) worst case (all cells)
  - Visited set: O(n\*m) worst case

**Interview narrative**
"For shortest path in a matrix, I use BFS instead of DFS. BFS processes level by level,
guaranteeing the first path found is shortest. I use a queue to process all cells at current
distance, then move to next level. I mark cells as visited when adding to queue to prevent
duplicates. Time is O(n*m) since we visit each cell once, space is O(n*m) for queue and
visited set."

**Full runnable code**
See `code/10_graphs/graphs.py` for matrix BFS implementation.

---

**Adjacency List Traversal**

**Concept in plain English**
Adjacency lists are the easiest graph format to traverse. We can easily find all neighbors of a
vertex without worrying about bounds. We can build adjacency lists from edge lists, then traverse
using DFS (count paths) or BFS (shortest path).

**Building Adjacency List from Edges**

**Visual: Directed Edges to Adjacency List**

```
Given edges:
["A", "B"] → A → B
["B", "C"] → B → C
["B", "E"] → B → E
["C", "E"] → C → E
["E", "D"] → E → D

Graph:
A → B → C
     ↓   ↓
     E → D

Adjacency List:
A: [B]
B: [C, E]
C: [E]
D: []
E: [D]
```

**Code snippet: Building Adjacency List**

```python
# Given directed edges, build adjacency list
edges = [["A", "B"], ["B", "C"], ["B", "E"], ["C", "E"], ["E", "D"]]

adjList = {}

for src, dst in edges:
    if src not in adjList:
        adjList[src] = []  # Initialize if not exists
    if dst not in adjList:
        adjList[dst] = []  # Initialize destination too
    adjList[src].append(dst)  # Add edge

# Result:
# adjList = {
#     "A": ["B"],
#     "B": ["C", "E"],
#     "C": ["E"],
#     "D": [],
#     "E": ["D"]
# }
```

**DFS on Adjacency List**

**Problem: Count paths from source to target**

Count number of paths from source node to target node using backtracking.

**Visual: DFS Traversal**

```
Graph:
A → B → C
     ↓   ↓
     E → D

Count paths from A to D:

Path 1: A → B → C → E → D ✓
Path 2: A → B → E → D ✓

Total: 2 paths
```

**Code snippet: DFS Count Paths**

```python
def dfs(node, target, adjList, visit):
    """
    Count paths from node to target using DFS with backtracking.

    Algorithm:
    1. If node already visited → return 0 (avoid cycles)
    2. If node == target → return 1 (found path!)
    3. Mark node as visited
    4. Recursively explore all neighbors
    5. Sum results from all neighbors
    6. Unmark node (backtrack)
    7. Return total count

    Time: O(V^V) - exponential, worst case
    Space: O(V) - recursion stack + visited set
    """
    if node in visit:
        return 0  # Already visited (cycle detected)

    if node == target:
        return 1  # Found target! Count this path

    count = 0
    visit.add(node)  # Mark as visited

    # Explore all neighbors
    for neighbor in adjList[node]:
        count += dfs(neighbor, target, adjList, visit)

    visit.remove(node)  # Backtrack: unmark
    return count
```

**Visual: DFS Backtracking Process**

```
Start: A, target: D
Visit set: {}

Step 1: Visit A → {A}
  Explore B → Visit B → {A, B}
    Explore C → Visit C → {A, B, C}
      Explore E → Visit E → {A, B, C, E}
        Explore D → Found! Return 1
      Backtrack: Remove E → {A, B, C}
    Backtrack: Remove C → {A, B}
    Explore E → Visit E → {A, B, E}
      Explore D → Found! Return 1
    Backtrack: Remove E → {A, B}
  Backtrack: Remove B → {A}
Backtrack: Remove A → {}

Total: 2 paths
```

**Time Complexity: DFS**

- **Worst case**: O(V^V) - exponential
  - Each vertex can have up to V neighbors
  - Decision tree with branching factor V
  - Height = V (worst case path length)
  - Total: V^V operations

**BFS on Adjacency List**

**Problem: Shortest path from node to target**

Find shortest path length (fewest vertices) from source to target.

**Visual: BFS Level-by-Level**

```
Graph:
A → B → C
     ↓   ↓
     E → D

BFS from A to D:

Level 0: A (length 0)
Level 1: B (length 1)
Level 2: C, E (length 2)
Level 3: D (length 3) ✓

Shortest path length: 3
```

**Code snippet: BFS Shortest Path**

```python
from collections import deque

def bfs(node, target, adjList):
    """
    Find shortest path length from node to target using BFS.

    Algorithm:
    1. Initialize queue with start node, mark as visited
    2. Process level by level:
       a. Process all nodes at current level
       b. Check if target reached
       c. Add unvisited neighbors to queue
       d. Mark neighbors as visited immediately
    3. Increment length after each level
    4. Return length when target found

    Time: O(V + E) - visit each vertex once, traverse each edge once
    Space: O(V) - queue + visited set
    """
    length = 0
    visit = set()
    visit.add(node)
    queue = deque()
    queue.append(node)

    while queue:
        # Process all nodes at current level
        for _ in range(len(queue)):
            curr = queue.popleft()

            if curr == target:
                return length  # Shortest path found!

            # Add unvisited neighbors
            for neighbor in adjList[curr]:
                if neighbor not in visit:
                    visit.add(neighbor)
                    queue.append(neighbor)

        length += 1  # Move to next level

    return -1  # Target not reachable
```

**Visual: BFS Process**

```
Queue state at each level:

Level 0: [A]
  Process A → Add B
  Queue: [B]
  length = 1

Level 1: [B]
  Process B → Add C, E
  Queue: [C, E]
  length = 2

Level 2: [C, E]
  Process C → Add E (already visited, skip)
  Process E → Add D
  Queue: [D]
  length = 3

Level 3: [D]
  Process D → Found target! ✓
  Return length = 3
```

**Time Complexity: BFS**

- **Time**: O(V + E)
  - Visit each vertex once: O(V)
  - Traverse each edge once: O(E)
  - Total: O(V + E)
- **Space**: O(V)
  - Queue: O(V) worst case
  - Visited set: O(V)

**Key insight**
BFS is more efficient than DFS for shortest path: O(V + E) vs O(V^V). BFS guarantees shortest
path because it explores level by level (by distance).

**DFS vs BFS on Adjacency List**

| Aspect    | DFS                  | BFS                  |
| --------- | -------------------- | -------------------- |
| Use case  | Count paths, explore | Shortest path        |
| Time      | O(V^V) exponential   | O(V + E) linear      |
| Space     | O(V) recursion       | O(V) queue           |
| Guarantee | Finds all paths      | Finds shortest first |

**Interview narrative**
"For adjacency lists, I build from edges using a hash map mapping vertices to neighbor lists.
For counting paths, I use DFS with backtracking - mark visited, explore neighbors, unmark when
backtracking. Time is exponential O(V^V) worst case. For shortest path, I use BFS - process level
by level, mark visited when adding to queue. Time is O(V + E) since we visit each vertex and edge
once. BFS is much more efficient for shortest path problems."

**Full runnable code**
See `code/10_graphs/graphs.py` for adjacency list DFS and BFS implementations.

---

