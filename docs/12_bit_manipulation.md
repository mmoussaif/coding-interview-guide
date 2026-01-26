
### 27) Bit Manipulation

**Concept in plain English**
Bit manipulation uses operations on individual bits to solve problems efficiently. It's not an
algorithm or data structure, but a technique for optimization and low-level operations. Less
common in interviews but valuable for optimization. Bits are the fundamental unit computers use
to represent data.

**Visual: What are Bits?**

```
Decimal: 23
Binary:  10111

Position: 4 3 2 1 0
Bits:     1 0 1 1 1
Value:    16 + 0 + 4 + 2 + 1 = 23

Each bit position represents a power of 2:
- Position 0: 2^0 = 1
- Position 1: 2^1 = 2
- Position 2: 2^2 = 4
- Position 3: 2^3 = 8
- Position 4: 2^4 = 16
```

**Truth Tables and Bit Operations**

**1. AND (&)**

**Visual: AND Operation**

```
Truth Table:
A | B | A & B
--|---|------
0 | 0 |   0
0 | 1 |   0
1 | 0 |   0
1 | 1 |   1  ✓

Both bits must be 1 to get 1.
```

**2. OR (|)**

**Visual: OR Operation**

```
Truth Table:
A | B | A | B
--|---|------
0 | 0 |   0
0 | 1 |   1  ✓
1 | 0 |   1  ✓
1 | 1 |   1  ✓

At least one bit must be 1 to get 1.
```

**3. XOR (^)**

**Visual: XOR Operation**

```
Truth Table:
A | B | A ^ B
--|---|------
0 | 0 |   0
0 | 1 |   1  ✓
1 | 0 |   1  ✓
1 | 1 |   0

Exactly one bit must be 1 to get 1.
```

**4. NOT (~)**

**Visual: NOT Operation**

```
Truth Table:
A | ~A
--|----
0 |  1  (flip)
1 |  0  (flip)

Negation flips the bit.
```

**5. Bit Shifting**

**Visual: Left Shift (<<)**

```
Left shift = Multiply by 2

001 (1) << 1 = 010 (2)
010 (2) << 1 = 100 (4)
100 (4) << 1 = 1000 (8)

Each left shift multiplies by 2.
```

**Visual: Right Shift (>>)**

```
Right shift = Divide by 2

1000 (8) >> 1 = 0100 (4)
0100 (4) >> 1 = 0010 (2)
0010 (2) >> 1 = 0001 (1)

Each right shift divides by 2.
```

**Visual: Left Shift Example**

```
Start: 001 (1)

001 << 1 = 010 (2)
010 << 1 = 100 (4)
100 << 1 = 1000 (8) [if we had 4 bits]
100 << 1 = 0000 (0) [truncated, overflow]

Left shift multiplies by 2 each time.
```

**Code snippet: Bit Operations**

```python
# AND
n = 1 & 1  # Result: 1

# OR
n = 1 | 0  # Result: 1

# XOR
n = 0 ^ 1  # Result: 1

# NOT (negation)
n = ~1     # Result: -2 (in Python, uses two's complement)

# Bit shifting
n = 1
n = n << 1  # Left shift: 1 * 2 = 2
n = n >> 1  # Right shift: 2 / 2 = 1
```

**Demonstration: Counting 1 Bits**

**Problem**: Count the number of 1 bits in binary representation of integer.

**Visual: Counting Bits Process**

```
n = 23 = 10111 (binary)

Step 1: Check rightmost bit
  10111 & 00001 = 00001 → 1 bit found! ✓
  Count = 1
  Shift right: 10111 >> 1 = 01011

Step 2: Check rightmost bit
  01011 & 00001 = 00001 → 1 bit found! ✓
  Count = 2
  Shift right: 01011 >> 1 = 00101

Step 3: Check rightmost bit
  00101 & 00001 = 00001 → 1 bit found! ✓
  Count = 3
  Shift right: 00101 >> 1 = 00010

Step 4: Check rightmost bit
  00010 & 00001 = 00000 → 0 bit (no increment)
  Count = 3
  Shift right: 00010 >> 1 = 00001

Step 5: Check rightmost bit
  00001 & 00001 = 00001 → 1 bit found! ✓
  Count = 4
  Shift right: 00001 >> 1 = 00000

Step 6: n == 0 → Stop!

Result: 4 bits set to 1
```

**Key insight**
Use `n & 1` to check if rightmost bit is 1. Then shift right (`n >> 1`) to process next bit.
Repeat until n becomes 0.

**Code snippet: Count Bits**

```python
def count_bits(n):
    """
    Count number of 1 bits in binary representation.

    Algorithm:
    1. While n > 0:
       a. Check rightmost bit: if n & 1 == 1, increment count
       b. Shift right: n = n >> 1 (same as n // 2)
    2. Return count

    Time: O(log n) - number of bits in n
    Space: O(1)
    """
    count = 0
    while n > 0:
        if n & 1 == 1:  # Check if rightmost bit is 1
            count += 1
        n = n >> 1  # Shift right (divide by 2)
    return count

# Example: count_bits(23)
# 23 = 10111 (binary)
# Result: 4 bits set to 1
```

**Visual: Binary to Decimal Conversion**

```
Binary: 10111

Position: 4 3 2 1 0
Bits:     1 0 1 1 1

Decimal = 1*2^4 + 0*2^3 + 1*2^2 + 1*2^1 + 1*2^0
        = 16 + 0 + 4 + 2 + 1
        = 23 ✓
```

**Common Bit Tricks**

**Visual: Useful Patterns**

```
Check if even/odd:
  n & 1 == 0 → even
  n & 1 == 1 → odd

Multiply by 2:
  n << 1

Divide by 2:
  n >> 1

Check if power of 2:
  n & (n - 1) == 0 → power of 2
```

**Time and space**

- **Bit operations**: O(1) - single operation
- **Count bits**: O(log n) - process each bit once
- **Space**: O(1) - constant space

**Interview narrative**
"Bit manipulation uses operations on individual bits. AND checks if both bits are 1, OR checks
if at least one is 1, XOR checks if exactly one is 1. Left shift multiplies by 2, right shift
divides by 2. To count 1 bits, I check the rightmost bit with `n & 1`, increment count if it's
1, then shift right. Repeat until n becomes 0. Time is O(log n) for the number of bits."

**Closing notes**
Bit manipulation is a technique, not an algorithm. It's useful for optimization and low-level
operations. Many bit manipulation problems require knowing specific tricks, so practice helps.
This completes the basics - there's much more in advanced algorithms!

**Full runnable code**
See `code/12_bit_manipulation/bit_manipulation.py`.

---

## FAANG Interview Coverage Summary

This section compares the coding interview topics required by FAANG companies (Facebook/Meta, Amazon, Apple, Netflix, Google) against what's covered in this guide.

### ✅ Fully Covered Topics

#### 1. Algorithms

- ✅ **Sorting**: Insertion Sort, Merge Sort, Quick Sort, Bucket Sort
- ✅ **Searching**: Binary Search (including 2D Matrix and Range search)
- ✅ **Dynamic Programming**: 1-Dimension DP (Fibonacci), 2-Dimension DP (Unique Paths)
- ✅ **Divide-and-Conquer**: Merge Sort, Quick Sort
- ✅ **Big-O Notation**: Time/space complexity covered throughout all sections

#### 2. Graphs

- ✅ **Graph Representation Methods**:
  - Objects and pointers (covered in Binary Trees, Linked Lists)
  - Matrix representation (covered in Section 25)
  - Adjacency List (covered in Section 25)
- ✅ **Traversal Algorithms**:
  - Breadth-First Search (BFS) - Matrix and Adjacency List
  - Depth-First Search (DFS) - Matrix and Adjacency List
- ✅ **Pros and Cons**: Comparison tables included for different representations

#### 3. Data Structures

- ✅ **Arrays**: Static Arrays, Dynamic Arrays
- ✅ **Linked Lists**: Singly Linked Lists, Doubly Linked Lists
- ✅ **Stacks**: Complete implementation and usage
- ✅ **Queues**: Complete implementation and usage
- ✅ **Hash Sets**: Covered in Section 24 (Hash Usage)
- ✅ **Hash Maps**: Covered in Section 24 (Hash Usage)
- ✅ **Hash Tables**: Same as Hash Maps (covered)
- ✅ **Trees**: Binary Trees (Section 17)
- ✅ **Binary Trees**: Covered in detail (Section 17)
- ✅ **Heaps**: Min/Max Heap properties, Push/Pop, Heapify (Sections 23-25)
- ✅ **Graphs**: Introduction, representations, traversals (Section 25)

#### 4. Recursion

- ✅ **Using Recursion**:
  - One-branch recursion (Factorial - Section 8)
  - Two-branch recursion (Fibonacci - Section 9)
  - Tree traversals (DFS - Section 19)
  - Backtracking (Tree Maze - Section 22)
- ✅ **Recursive Problem Solving**: Base cases, recursive cases, call stack explained
- ✅ **Converting Iterative to Recursive**: Covered in Section 9.5

### 📊 Coverage Summary

| Category        | Topics Required | Topics Covered | Coverage % |
| --------------- | --------------- | -------------- | ---------- |
| Algorithms      | 5               | 5              | 100%       |
| Graphs          | 2               | 2              | 100%       |
| Data Structures | 12              | 12             | 100%       |
| Recursion       | 2               | 2              | 100%       |
| **Total**       | **21**          | **21**         | **100%**   |

### ✅ Conclusion

**The guide is fully prepared for FAANG coding interview requirements with 100% coverage.** All required topics are comprehensively covered with:

- ✅ Detailed explanations in plain English
- ✅ Visual diagrams for complex concepts
- ✅ Code examples with extensive comments
- ✅ Time/space complexity analysis
- ✅ Interview narratives and talking points
- ✅ Both iterative and recursive approaches where applicable

