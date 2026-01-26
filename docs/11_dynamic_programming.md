
### 26) 1-Dimension Dynamic Programming

**Concept in plain English**
Dynamic Programming (DP) is optimized recursion. It breaks big problems into smaller subproblems
and stores results to avoid recomputation. Instead of recalculating the same subproblem multiple
times (exponential time), we cache results and reuse them (linear time).

**Visual: What is DP?**

```
Recursion (Brute Force):
  Calculate F(5)
  → Calculate F(4) and F(3)
  → Calculate F(3) and F(2) [F(3) calculated twice!]
  → Calculate F(2) and F(1) [F(2) calculated three times!]
  → Exponential time O(2^n) ❌

Dynamic Programming:
  Calculate F(5)
  → Calculate F(4) and F(3) [store results]
  → Calculate F(3) [reuse from cache!]
  → Calculate F(2) [reuse from cache!]
  → Linear time O(n) ✓
```

**Dynamic Programming vs Recursion**

**Visual: Repeated Calculations in Recursion**

```
Fibonacci tree for F(5):

        F(5)
       /    \
    F(4)    F(3)
    /  \    /  \
  F(3) F(2) F(2) F(1)
  / \  / \  / \
F(2)F(1)F(1)F(0) ...

F(2) calculated 3 times! ❌
F(3) calculated 2 times! ❌

Wasteful recomputation!
```

**Key insight**
DP avoids repeated work by caching results. Once we compute F(3), we store it and reuse it
instead of recalculating. This transforms exponential O(2^n) into linear O(n).

**Top-Down Approach (Memoization)**

Memoization = recursion + caching. We traverse top-down (root to base cases) and cache results
as we compute them.

**Visual: Memoization Process**

```
Calculate F(5):
1. Check cache → Not found
2. Calculate F(4) + F(3)
   a. Calculate F(4):
      - Check cache → Not found
      - Calculate F(3) + F(2)
        - Calculate F(3): Store in cache {3: 2}
        - Calculate F(2): Store in cache {2: 1}
      - Store F(4) in cache {4: 3}
   b. Calculate F(3):
      - Check cache → Found! Return 2 ✓
3. Store F(5) in cache {5: 5}

Cache: {2: 1, 3: 2, 4: 3, 5: 5}
```

**Code snippet: Memoization**

```python
def memoization(n, cache):
    """
    Fibonacci using top-down DP (memoization).

    Algorithm:
    1. Base case: n <= 1 → return n
    2. Check cache: if n in cache → return cached value
    3. Compute: F(n) = F(n-1) + F(n-2)
    4. Store in cache before returning

    Time: O(n) - each subproblem computed once
    Space: O(n) - cache + recursion stack
    """
    if n <= 1:
        return n

    # Check cache (memoization)
    if n in cache:
        return cache[n]

    # Compute and store in cache
    cache[n] = memoization(n - 1, cache) + memoization(n - 2, cache)
    return cache[n]

# Usage
cache = {}
result = memoization(5, cache)  # O(n) time!
```

**Key insight**
Memoization adds a cache check before recursion. If result exists, return it. Otherwise,
compute, store, then return. This eliminates repeated calculations.

**Bottom-Up Approach (Tabulation)**

Tabulation = build table from base cases upward. We compute F(0), F(1), F(2), ... F(n) in order,
storing results in an array.

**Visual: Tabulation Process**

```
Array: [0, 1, ?, ?, ?, ?]
Index:  0  1  2  3  4  5

Step 1: F(2) = F(1) + F(0) = 1 + 0 = 1
Array: [0, 1, 1, ?, ?, ?]

Step 2: F(3) = F(2) + F(1) = 1 + 1 = 2
Array: [0, 1, 1, 2, ?, ?]

Step 3: F(4) = F(3) + F(2) = 2 + 1 = 3
Array: [0, 1, 1, 2, 3, ?]

Step 4: F(5) = F(4) + F(3) = 3 + 2 = 5
Array: [0, 1, 1, 2, 3, 5] ✓
```

**Code snippet: Tabulation (Full Array)**

```python
def tabulation_full(n):
    """
    Fibonacci using bottom-up DP (tabulation) with full array.

    Algorithm:
    1. Create array of size n+1
    2. Initialize base cases: dp[0] = 0, dp[1] = 1
    3. Fill array from 2 to n: dp[i] = dp[i-1] + dp[i-2]
    4. Return dp[n]

    Time: O(n)
    Space: O(n) - array of size n+1
    """
    if n < 2:
        return n

    dp = [0] * (n + 1)
    dp[0] = 0
    dp[1] = 1

    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]

    return dp[n]
```

**Space Optimization: O(1) Space**

We only need the last two values to compute the next! Instead of storing all values, we can
use just two variables.

**Visual: Space Optimization**

```
Full array: [0, 1, 1, 2, 3, 5]
              ↑  ↑
            Only need these two!

Optimized: Use two variables
  prev2 = 0  (F(i-2))
  prev1 = 1  (F(i-1))

  For F(2):
    curr = prev1 + prev2 = 1 + 0 = 1
    prev2 = prev1 = 1
    prev1 = curr = 1

  For F(3):
    curr = prev1 + prev2 = 1 + 1 = 2
    prev2 = prev1 = 1
    prev1 = curr = 2

  Continue...
```

**Code snippet: Space-Optimized Tabulation**

```python
def dp_optimized(n):
    """
    Fibonacci using bottom-up DP with O(1) space.

    Algorithm:
    1. Base case: n < 2 → return n
    2. Use two variables: prev2 (F(i-2)), prev1 (F(i-1))
    3. Iterate from 2 to n:
       a. Calculate curr = prev1 + prev2
       b. Update: prev2 = prev1, prev1 = curr
    4. Return prev1 (or curr)

    Time: O(n)
    Space: O(1) - only two variables!
    """
    if n < 2:
        return n

    # Only need last two values
    prev2 = 0  # F(i-2)
    prev1 = 1  # F(i-1)

    for i in range(2, n + 1):
        curr = prev1 + prev2
        prev2 = prev1  # Move prev1 to prev2
        prev1 = curr  # Move curr to prev1

    return prev1
```

**Visual: Space Optimization Process**

```
n = 5

i=2: prev2=0, prev1=1
     curr = 1 + 0 = 1
     prev2 = 1, prev1 = 1

i=3: prev2=1, prev1=1
     curr = 1 + 1 = 2
     prev2 = 1, prev1 = 2

i=4: prev2=1, prev1=2
     curr = 2 + 1 = 3
     prev2 = 2, prev1 = 3

i=5: prev2=2, prev1=3
     curr = 3 + 2 = 5
     prev2 = 3, prev1 = 5

Return: 5 ✓
```

**Key insight**
For 1-D DP, we often only need the last k values (k=2 for Fibonacci). Instead of storing all
n values, we can use k variables and achieve O(1) space.

**Comparison: All Approaches**

| Approach        | Time   | Space | Notes                    |
| --------------- | ------ | ----- | ------------------------ |
| Brute Force     | O(2^n) | O(n)  | Repeated calculations ❌ |
| Memoization     | O(n)   | O(n)  | Top-down, recursion      |
| Tabulation      | O(n)   | O(n)  | Bottom-up, iterative     |
| Space-Optimized | O(n)   | O(1)  | Bottom-up, two variables |

**Time and space**

- **Brute Force**: O(2^n) time, O(n) space
- **Memoization**: O(n) time, O(n) space (cache + stack)
- **Tabulation**: O(n) time, O(n) space (array)
- **Space-Optimized**: O(n) time, O(1) space (two variables)

**Interview narrative**
"Dynamic Programming optimizes recursion by caching results. For Fibonacci, brute force is O(2^n)
due to repeated calculations. With memoization (top-down), I cache results as I compute them,
reducing to O(n). With tabulation (bottom-up), I build an array from base cases upward, also O(n).
For space optimization, I only need the last two values, so I use two variables instead of an array,
achieving O(1) space while keeping O(n) time."

**Full runnable code**
See `code/11_dynamic_programming/dynamic_programming.py`.

---

**2-Dimension Dynamic Programming**

**Concept in plain English**
When subproblems depend on two variables (like row and column), we use 2-D DP. We cache results
in a 2D array instead of 1D. For space optimization, we often only need the previous row/column,
reducing space from O(n\*m) to O(m) or O(n).

**Problem: Unique Paths**

Count unique paths from top-left (0,0) to bottom-right (m-1,n-1). You can only move down or right.

**Visual: Problem Setup**

```
Grid (3x3):
[0, 0, 0]
[0, 0, 0]
[0, 0, 0]

Start: (0,0) 🔴
End: (2,2) 🔵

Allowed moves: Down (↓) or Right (→)

Example path:
(0,0) → (0,1) → (0,2) → (1,2) → (2,2)
```

**Brute Force Approach**

**Visual: Brute Force Recursion Tree**

```
Calculate paths from (0,0):

        (0,0)
       /      \
    (1,0)    (0,1)
    /  \      /  \
(2,0) (1,1) (1,1) (0,2)
       ...   ...   ...

(1,1) calculated twice! ❌
Same coordinate visited multiple times!
```

**Code snippet: Brute Force**

```python
def brute_force(r, c, rows, cols):
    """
    Count unique paths using brute force recursion.

    Algorithm:
    1. Base case: Out of bounds → return 0
    2. Base case: Reached destination → return 1
    3. Sum paths from moving down + moving right

    Time: O(2^(n+m)) - exponential
          Each cell has 2 choices, depth = n+m
    Space: O(n+m) - recursion stack depth
    """
    if r == rows or c == cols:
        return 0  # Out of bounds

    if r == rows - 1 and c == cols - 1:
        return 1  # Reached destination!

    # Sum paths from both directions
    return (brute_force(r + 1, c, rows, cols) +  # Move down
            brute_force(r, c + 1, rows, cols))    # Move right
```

**The Issue**

**Visual: Repeated Calculations**

```
Calculate paths from (0,0):
  → Calculate (1,0) and (0,1)
  → Calculate (1,1) from (1,0)
  → Calculate (1,1) from (0,1) [recalculated!] ❌

Same coordinate (1,1) calculated multiple times!
As grid grows, exponential work!
```

**Key insight**
Brute force recalculates the same coordinates multiple times. We can cache results in a 2D
array to avoid recomputation, reducing time from O(2^(n+m)) to O(n\*m).

**Top-Down Approach (Memoization)**

**Visual: Memoization Process**

```
Cache: 2D array cache[r][c] = paths from (r,c) to destination

Calculate (0,0):
  → Calculate (1,0) → Store in cache[1][0]
  → Calculate (0,1) → Store in cache[0][1]
  → Calculate (1,1) → Store in cache[1][1]

Later, when calculating (0,1):
  → Need (1,1) → Check cache → Found! Return ✓
  → No recalculation needed!
```

**Code snippet: Memoization**

```python
def memoization(r, c, rows, cols, cache):
    """
    Count unique paths using top-down DP (memoization).

    Algorithm:
    1. Base case: Out of bounds → return 0
    2. Check cache: if computed → return cached value
    3. Base case: Reached destination → return 1
    4. Compute: paths = paths_down + paths_right
    5. Store in cache before returning

    Time: O(n*m) - each cell computed once
    Space: O(n*m) - 2D cache array + recursion stack
    """
    if r == rows or c == cols:
        return 0

    # Check cache (memoization)
    if cache[r][c] > 0:
        return cache[r][c]

    if r == rows - 1 and c == cols - 1:
        return 1

    # Compute and store in cache
    cache[r][c] = (memoization(r + 1, c, rows, cols, cache) +
                   memoization(r, c + 1, rows, cols, cache))
    return cache[r][c]

# Usage
rows, cols = 3, 3
cache = [[0] * cols for _ in range(rows)]
result = memoization(0, 0, rows, cols, cache)
```

**Bottom-Up Approach (Tabulation)**

**Visual: Building Table Bottom-Up**

```
Start from destination (2,2) and work backwards:

Step 1: Initialize bottom row and right column
[?, ?, 1]
[?, ?, 1]
[1, 1, 1]  ← Destination = 1

Step 2: Fill from bottom-right to top-left
[6, 3, 1]
[3, 2, 1]
[1, 1, 1]

Formula: paths[r][c] = paths[r+1][c] + paths[r][c+1]
```

**Code snippet: Tabulation (Full 2D Array)**

```python
def tabulation_full(rows, cols):
    """
    Count unique paths using bottom-up DP (tabulation) with full 2D array.

    Algorithm:
    1. Create 2D array dp[rows][cols]
    2. Initialize: dp[rows-1][cols-1] = 1 (destination)
    3. Fill from bottom-right to top-left:
       dp[r][c] = dp[r+1][c] + dp[r][c+1]
    4. Return dp[0][0]

    Time: O(n*m)
    Space: O(n*m) - full 2D array
    """
    dp = [[0] * cols for _ in range(rows)]
    dp[rows - 1][cols - 1] = 1  # Destination

    # Fill from bottom-right to top-left
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, -1, -1):
            if r == rows - 1 and c == cols - 1:
                continue  # Already set
            down = dp[r + 1][c] if r + 1 < rows else 0
            right = dp[r][c + 1] if c + 1 < cols else 0
            dp[r][c] = down + right

    return dp[0][0]
```

**Space Optimization: O(m) Space**

We only need the previous row to calculate the current row! Instead of storing all rows, we
can use just two rows (or even one with careful ordering).

**Visual: Space Optimization**

```
Full 2D array:
[6, 3, 1]
[3, 2, 1]  ← prevRow
[1, 1, 1]

To calculate row above:
[?, ?, 1]  ← curRow
[3, 2, 1]  ← prevRow (needed)

Only need prevRow! Can reuse space.
```

**Code snippet: Space-Optimized Tabulation**

```python
def dp_optimized(rows, cols):
    """
    Count unique paths using bottom-up DP with O(m) space.

    Key insight: To calculate row r, we only need row r+1.
    We can use just one previous row instead of full 2D array.

    Algorithm:
    1. Initialize prevRow with all 0s (or 1s for bottom row)
    2. For each row from bottom to top:
       a. Initialize curRow
       b. Set rightmost column = 1
       c. Fill from right to left: curRow[c] = curRow[c+1] + prevRow[c]
       d. Update prevRow = curRow
    3. Return prevRow[0]

    Time: O(n*m)
    Space: O(m) - only two rows (prevRow and curRow)
    """
    prevRow = [0] * cols

    # Process from bottom row to top row
    for r in range(rows - 1, -1, -1):
        curRow = [0] * cols
        curRow[cols - 1] = 1  # Rightmost column always 1

        # Fill from right to left
        for c in range(cols - 2, -1, -1):
            curRow[c] = curRow[c + 1] + prevRow[c]

        prevRow = curRow  # Move to next row

    return prevRow[0]
```

**Visual: Space Optimization Process**

```
rows=3, cols=3

r=2 (bottom row):
  prevRow = [0, 0, 0]
  curRow = [1, 1, 1]  (rightmost = 1, fill right to left)
  prevRow = [1, 1, 1]

r=1 (middle row):
  prevRow = [1, 1, 1]
  curRow[2] = 1
  curRow[1] = curRow[2] + prevRow[1] = 1 + 1 = 2
  curRow[0] = curRow[1] + prevRow[0] = 2 + 1 = 3
  curRow = [3, 2, 1]
  prevRow = [3, 2, 1]

r=0 (top row):
  prevRow = [3, 2, 1]
  curRow[2] = 1
  curRow[1] = curRow[2] + prevRow[1] = 1 + 2 = 3
  curRow[0] = curRow[1] + prevRow[0] = 3 + 3 = 6
  prevRow = [6, 3, 1]

Return prevRow[0] = 6 ✓
```

**Key insight**
For 2-D DP, we often only need the previous row/column. By processing row by row and reusing
space, we reduce space from O(n\*m) to O(m) while keeping O(n\*m) time.

**Comparison: All Approaches**

| Approach        | Time       | Space   | Notes                    |
| --------------- | ---------- | ------- | ------------------------ |
| Brute Force     | O(2^(n+m)) | O(n+m)  | Repeated calculations ❌ |
| Memoization     | O(n\*m)    | O(n\*m) | Top-down, 2D cache       |
| Tabulation      | O(n\*m)    | O(n\*m) | Bottom-up, full 2D array |
| Space-Optimized | O(n\*m)    | O(m)    | Bottom-up, one row       |

**Time and space**

- **Brute Force**: O(2^(n+m)) time, O(n+m) space
- **Memoization**: O(n\*m) time, O(n\*m) space (2D cache + stack)
- **Tabulation**: O(n\*m) time, O(n\*m) space (full 2D array)
- **Space-Optimized**: O(n\*m) time, O(m) space (one row)

**Interview narrative**
"For 2-D DP problems like unique paths, brute force is O(2^(n+m)) due to repeated calculations.
With memoization, I cache results in a 2D array, reducing to O(n\*m) time. With tabulation, I
build the table bottom-up from destination to start. For space optimization, I only need the
previous row to calculate the current row, reducing space from O(n\*m) to O(m) while keeping
O(n\*m) time."

**Full runnable code**
See `code/11_dynamic_programming/dynamic_programming.py` for 2-D DP implementations.

---

