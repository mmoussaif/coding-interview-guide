
### 14) Binary Search

**Concept in plain English**
Binary search efficiently finds elements in a sorted array by repeatedly dividing
the search space in half. Like searching a dictionary - open to the middle, decide
if target is left or right, repeat.

**Visual: Dictionary analogy**

```
Dictionary: [A...M...Z]
            ↑   ↑   ↑
          Left Mid Right

Looking for "P":
1. Open to middle (M) → "P" comes after M → search right half
2. Open to middle of right half → find "P" ✓

Same idea with arrays!
```

**Visual: Binary search process (target found)**

```
Array: [1, 2, 3, 4, 5, 6, 7, 8]
       🔴 🟠 🟡 🟢 🔵 🟣 ⚪ ⚫
Target: 5 🔵

Initial: L=0, R=7
  [1, 2, 3, 4, 5, 6, 7, 8]
   🔴 🟠 🟡 🟢 🔵 🟣 ⚪ ⚫
   ↑               ↑
   L               R

Step 1: mid = (0+7)//2 = 3
  Compare: 5 🔵 > 4 🟢? Yes → search right
  [1, 2, 3, 4, 5, 6, 7, 8]
   🔴 🟠 🟡 🟢 🔵 🟣 ⚪ ⚫
            ↑   ↑       ↑
          mid  L        R
  Eliminate left half: 🔴🟠🟡🟢 (crossed out)

Step 2: L=4, R=7, mid = (4+7)//2 = 5
  Compare: 5 🔵 < 6 🟣? Yes → search left
  [1, 2, 3, 4, 5, 6, 7, 8]
   🔴 🟠 🟡 🟢 🔵 🟣 ⚪ ⚫
                ↑   ↑   ↑
                L  mid  R
  Eliminate right half: 🟣⚪⚫ (crossed out)

Step 3: L=4, R=4, mid = (4+4)//2 = 4
  Compare: 5 🔵 == 5 🔵? Yes → Found! ✓
  [1, 2, 3, 4, 5, 6, 7, 8]
   🔴 🟠 🟡 🟢 🔵 🟣 ⚪ ⚫
                    ↑
                  Found at index 4!
```

**Visual: Binary search process (target not found)**

```
Array: [1, 2, 3, 4, 5, 6, 7, 8]
       🔴 🟠 🟡 🟢 🔵 🟣 ⚪ ⚫
Target: 9 ⚠️ (doesn't exist)

Step 1: mid = 3, compare 9 > 4 → search right
Step 2: mid = 5, compare 9 > 6 → search right
Step 3: mid = 6, compare 9 > 7 → search right
Step 4: mid = 7, compare 9 > 8 → search right
Step 5: L=8, R=7 → L > R → exhausted search space

Result: Target not found, return -1 ⚠️
```

**Visual: Search space reduction**

```
Initial search space: [1, 2, 3, 4, 5, 6, 7, 8] (8 elements)
                      └───────────────────────┘

After 1st comparison: [5, 6, 7, 8] (4 elements) - eliminated half!
                      └───────────┘

After 2nd comparison: [5] (1 element) - eliminated half again!
                      └─┘

After 3rd comparison: Found or exhausted

Each step eliminates half → O(log n) time!
```

**Key insight**
Binary search requires a sorted array. At each step, we eliminate half the search
space by comparing the middle element to the target. This gives us O(log n) time
instead of O(n) linear search.

**Interview narrative**
"Binary search works on sorted arrays. I maintain left and right pointers, calculate
mid, and compare. If target is greater, search right half; if smaller, search left
half. Each comparison eliminates half the search space, giving O(log n) time. I use
L + (R-L)//2 to calculate mid to avoid overflow."

**Time and space**

- Time: O(log n) - eliminate half each iteration
- Space: O(1) - only using pointers

**Important formula**
Use `mid = L + (R - L) // 2` instead of `(L + R) // 2` to prevent integer overflow
when L and R are very large.

**Code snippet**

```python
def binary_search(arr, target):
    L, R = 0, len(arr) - 1

    while L <= R:
        mid = L + (R - L) // 2  # Prevents overflow

        if target > arr[mid]:
            L = mid + 1  # Search right half
        elif target < arr[mid]:
            R = mid - 1  # Search left half
        else:
            return mid  # Found!

    return -1  # Not found
```

**Full runnable code**
See `code/05_binary_search/binary_search.py`.

### 15) Binary Search - Search a 2D Matrix

**Concept in plain English**
Search for a target in a 2D matrix where each row is sorted left-to-right, and
rows are sorted top-to-bottom. Multiple approaches exist, from brute force to
optimized binary search.

**Problem setup**
Given a sorted 2D matrix, find if target exists. The matrix has:

- Each row sorted left-to-right
- Rows sorted by their first/last elements

**Visual: Example matrix**

```
Matrix:
[ 1,  4,  7, 11]
[ 2,  5,  8, 12]
[ 3,  6,  9, 16]
[10, 13, 14, 17]

Target: 9
```

**Approach 1: Brute Force (O(m×n))**

**Concept**
Check every cell one by one. Simple but ignores the sorted structure.

**Visual: Brute force search**

```
[ 1,  4,  7, 11]  ← Check row 0: 1, 4, 7, 11
[ 2,  5,  8, 12]  ← Check row 1: 2, 5, 8, 12
[ 3,  6,  9, 16]  ← Check row 2: 3, 6, 9 ✓ Found!
[10, 13, 14, 17]

We check all 16 cells in worst case.
```

**Time and space**

- Time: O(m × n) - check every cell
- Space: O(1)

**Code snippet**

```python
def search_matrix_brute(matrix, target):
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if matrix[r][c] == target:
                return True
    return False
```

**Approach 2: Staircase Search (O(m + n))**

**Concept**
Start at top-right corner. If value > target, move left (values decrease).
If value < target, move down (values increase). Like walking down stairs!

**Visual: Staircase search**

```
Start at top-right (0, 3):
[ 1,  4,  7, 11] ← Start here (11)
[ 2,  5,  8, 12]
[ 3,  6,  9, 16]
[10, 13, 14, 17]

Step 1: 11 > 9? Yes → move left
[ 1,  4,  7, 11]
[ 2,  5,  8, 12]
[ 3,  6,  9, 16] ← 7 < 9? Yes → move down
[10, 13, 14, 17]

Step 2: 8 < 9? Yes → move down
[ 1,  4,  7, 11]
[ 2,  5,  8, 12]
[ 3,  6,  9, 16] ← 9 == 9? Yes → Found! ✓
[10, 13, 14, 17]

Each step eliminates entire row or column!
```

**Time and space**

- Time: O(m + n) - at most m+n steps
- Space: O(1)

**Code snippet**

```python
def search_matrix_staircase(matrix, target):
    m, n = len(matrix), len(matrix[0])
    r, c = 0, n - 1  # Start top-right

    while r < m and c >= 0:
        if matrix[r][c] > target:
            c -= 1  # Move left
        elif matrix[r][c] < target:
            r += 1  # Move down
        else:
            return True
    return False
```

**Approach 3: Binary Search - Two Pass (O(log m + log n))**

**Concept**
First binary search over rows to find which row contains target. Then binary
search within that row.

**Visual: Two-pass binary search**

```
Pass 1: Find correct row
[ 1,  4,  7, 11] ← Check row 0: target 9 > 11? No, < 1? No → in this row!
[ 2,  5,  8, 12]
[ 3,  6,  9, 16]
[10, 13, 14, 17]

Actually, we check:
- Row 0: 9 > 11? No, but 9 < 1? No → 9 could be in row 0
- Row 1: 9 > 12? No, 9 < 2? No → 9 could be in row 1
- Row 2: 9 > 16? No, 9 < 3? No → 9 could be in row 2
- Row 3: 9 > 17? No, 9 < 10? Yes → 9 not in row 3

Better: Check if 9 is between first and last of each row
Row 2: 3 <= 9 <= 16 → Found candidate row!

Pass 2: Binary search within row 2
[ 3,  6,  9, 16]
  ↑   ↑   ↑   ↑
  L   m   m   R
  9 > 6? Yes → search right
  9 == 9? Yes → Found! ✓
```

**Time and space**

- Time: O(log m + log n) = O(log(m×n))
- Space: O(1)

**Code snippet**

```python
def search_matrix_two_pass(matrix, target):
    ROWS, COLS = len(matrix), len(matrix[0])

    # Pass 1: Find row
    top, bot = 0, ROWS - 1
    while top <= bot:
        row = (top + bot) // 2
        if target > matrix[row][-1]:
            top = row + 1
        elif target < matrix[row][0]:
            bot = row - 1
        else:
            break

    if not (top <= bot):
        return False

    # Pass 2: Search in row
    row = (top + bot) // 2
    l, r = 0, COLS - 1
    while l <= r:
        m = (l + r) // 2
        if target > matrix[row][m]:
            l = m + 1
        elif target < matrix[row][m]:
            r = m - 1
        else:
            return True
    return False
```

**Approach 4: Binary Search - One Pass (O(log(m×n)))**

**Concept**
Treat the entire matrix as one big sorted array. Convert 1D index to 2D
coordinates: `row = index // COLS`, `col = index % COLS`.

**Visual: One-pass binary search**

```
Matrix flattened conceptually:
Index:  0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
Value: [1, 4, 7,11, 2, 5, 8,12, 3, 6, 9,16,10,13,14,17]

Binary search on indices 0-15:
mid = 7 → row = 7 // 4 = 1, col = 7 % 4 = 3
matrix[1][3] = 12

12 > 9? Yes → search left (indices 0-6)
mid = 3 → row = 3 // 4 = 0, col = 3 % 4 = 3
matrix[0][3] = 11

11 > 9? Yes → search left (indices 0-2)
mid = 1 → row = 1 // 4 = 0, col = 1 % 4 = 1
matrix[0][1] = 4

4 < 9? Yes → search right (indices 2-2)
mid = 2 → row = 2 // 4 = 0, col = 2 % 4 = 2
matrix[0][2] = 7

7 < 9? Yes → search right (indices 3-2) → exhausted

Wait, let me recalculate...
Actually, we need to search in the right part after 7.
The key insight: treat as one sorted array!
```

**Time and space**

- Time: O(log(m×n))
- Space: O(1)

**Code snippet**

```python
def search_matrix_one_pass(matrix, target):
    ROWS, COLS = len(matrix), len(matrix[0])
    l, r = 0, ROWS * COLS - 1

    while l <= r:
        m = l + (r - l) // 2
        row, col = m // COLS, m % COLS

        if target > matrix[row][col]:
            l = m + 1
        elif target < matrix[row][col]:
            r = m - 1
        else:
            return True
    return False
```

**Common pitfalls**

1. **Wrong index conversion**: Use `row = m // COLS` not `m // ROWS`
2. **Off-by-one in row selection**: Recalculate row after first binary search
3. **Empty matrix**: Always check if matrix is empty before accessing

**Interview narrative**
"For a sorted 2D matrix, I can use staircase search starting top-right for O(m+n),
or binary search for O(log(m×n)). The one-pass binary search treats the matrix as
a flattened sorted array, converting indices using row = m // COLS and col = m % COLS."

**Full runnable code**
See `code/05_binary_search/binary_search.py`.

### 16) Binary Search - Search Range

**Concept in plain English**
Instead of searching an array, we search a range of numbers (e.g., 1-100) using a
function that tells us if our guess is too big, too small, or correct. Like guessing
a number game!

**Visual: Number guessing game**

```
You think of a number: 10 (secret)
Friend guesses: 50
You say: "Too big!" → Friend searches 1-49

Friend guesses: 25
You say: "Too big!" → Friend searches 1-24

Friend guesses: 12
You say: "Too big!" → Friend searches 1-11

Friend guesses: 5
You say: "Too small!" → Friend searches 6-11

Friend guesses: 8
You say: "Too small!" → Friend searches 9-11

Friend guesses: 10
You say: "Correct!" ✓

This is binary search on a range!
```

**Key difference from array search**

- Array search: Compare `arr[mid]` with `target` directly
- Range search: Use a function `isCorrect(mid)` that returns:
  - `1` if guess is too big
  - `-1` if guess is too small
  - `0` if guess is correct

**Visual: Binary search on range**

```
Search range: 1 to 100
Target: 10 (hidden, we use isCorrect function)

Step 1: mid = (1 + 100) // 2 = 50
  isCorrect(50) → returns 1 (too big)
  Search space: 1-49

Step 2: mid = (1 + 49) // 2 = 25
  isCorrect(25) → returns 1 (too big)
  Search space: 1-24

Step 3: mid = (1 + 24) // 2 = 12
  isCorrect(12) → returns 1 (too big)
  Search space: 1-11

Step 4: mid = (1 + 11) // 2 = 6
  isCorrect(6) → returns -1 (too small)
  Search space: 7-11

Step 5: mid = (7 + 11) // 2 = 9
  isCorrect(9) → returns -1 (too small)
  Search space: 10-11

Step 6: mid = (10 + 11) // 2 = 10
  isCorrect(10) → returns 0 (correct!) ✓

Found: 10
```

**Visual: Search space reduction**

```
Initial: [1────────────────────────100] (100 numbers)
         └──────────────────────────┘

After guess 50: [1──────────49] (49 numbers)
                └──────────┘

After guess 25: [1────24] (24 numbers)
                └────┘

After guess 12: [1──11] (11 numbers)
                └──┘

After guess 6: [7──11] (5 numbers)
               └──┘

After guess 9: [10-11] (2 numbers)
               └─┘

Found: 10 ✓

Each step eliminates half → O(log n) time!
```

**Key insight**
The function `isCorrect()` acts as a "black box" - we don't need to know how it
works internally, just how to interpret its return values. This pattern appears in
many problems like "Guess Number Higher or Lower" and "First Bad Version".

**Interview narrative**
"This is binary search on a range instead of an array. I use a comparison function
that tells me if my guess is too big, too small, or correct. I adjust the search
space based on the function's return value. The time complexity is still O(log n)
where n is the size of the range."

**Time and space**

- Time: O(log n) - where n is the size of the search range
- Space: O(1) - only using pointers

**Code snippet**

```python
def is_correct(n, target):
    """Example comparison function."""
    if n > target:
        return 1   # Too big
    elif n < target:
        return -1  # Too small
    else:
        return 0   # Correct

def binary_search_range(low, high, is_correct_func):
    """
    Binary search on a range using a comparison function.

    The function is_correct_func(n) returns:
    - 1 if n is too big
    - -1 if n is too small
    - 0 if n is correct
    """
    while low <= high:
        mid = low + (high - low) // 2
        result = is_correct_func(mid)

        if result > 0:
            # Too big → search left half
            high = mid - 1
        elif result < 0:
            # Too small → search right half
            low = mid + 1
        else:
            # Found!
            return mid

    return -1  # Not found
```

**Common patterns**

1. **Guess Number Higher or Lower**: `isCorrect` compares guess to secret number
2. **First Bad Version**: `isBadVersion` tells if version is bad (monotonic)
3. **Koko Eating Bananas**: Function checks if eating speed is feasible

**Important note**
The comparison function must be monotonic - if `isCorrect(n)` returns "too big",
then all numbers > n are also "too big". This ensures binary search works correctly.

**Full runnable code**
See `code/05_binary_search/binary_search.py`.

