# Recursion

Recursion is a powerful technique where a function calls itself to solve smaller sub-problems. Understanding recursion is essential for trees, backtracking, and many algorithms.

---

## One-Branch Recursion (Factorial)

**Concept in plain English**
Recursion is when a function calls itself with a smaller input. It breaks problems
into smaller sub-problems and solves them in reverse order.

**Visual: Call stack for factorial(5)**

```
Call Stack (going down - building up):
┌─────────────────────────┐
│ factorial(5)            │ ← 🔴 Initial call
│ returns 5 * factorial(4)│
└─────────────────────────┘
         ↓ calls
┌─────────────────────────┐
│ factorial(4)            │ ← 🟠 Recursive call
│ returns 4 * factorial(3)│
└─────────────────────────┘
         ↓ calls
┌─────────────────────────┐
│ factorial(3)            │ ← 🟡 Recursive call
│ returns 3 * factorial(2)│
└─────────────────────────┘
         ↓ calls
┌─────────────────────────┐
│ factorial(2)            │ ← 🟢 Recursive call
│ returns 2 * factorial(1)│
└─────────────────────────┘
         ↓ calls
┌─────────────────────────┐
│ factorial(1)            │ ← 🔵 Base case!
│ returns 1               │
└─────────────────────────┘

Now unwinding (going back up):
🔵 factorial(1) = 1
🟢 factorial(2) = 2 * 1 = 2
🟡 factorial(3) = 3 * 2 = 6
🟠 factorial(4) = 4 * 6 = 24
🔴 factorial(5) = 5 * 24 = 120 ✓

🔴 = Initial call
🟠🟡🟢 = Recursive calls (going down)
🔵 = Base case (stops recursion)
Then we combine results going back up!
```

**Visual: Recursion tree**

```
factorial(5)
    │
    ├─ 5 * factorial(4)
           │
           ├─ 4 * factorial(3)
                  │
                  ├─ 3 * factorial(2)
                         │
                         ├─ 2 * factorial(1)
                                │
                                └─ 1 (base case)
```

**Key components**

- Base case: stops the recursion (e.g., n <= 1)
- Recursive case: calls itself with smaller input

**Interview narrative**
"I'll use recursion to break this into smaller sub-problems. The base case handles
the smallest problem, and the recursive case builds up the solution. We solve
sub-problems going down, then combine results going back up."

**Time and space**

- Time: O(n) - n function calls
- Space: O(n) - call stack depth

**Code snippet**

```python
def factorial(n):
    # Base case: smallest problem
    if n <= 1:
        return 1

    # Recursive case: break into smaller problem
    return n * factorial(n - 1)
```

**Full runnable code**
See `code/03_recursion/factorial.py`.

---

## Two-Branch Recursion (Fibonacci)

**Concept in plain English**
Multi-branch recursion calls itself multiple times. Fibonacci sums the two previous
numbers, so each call spawns two more calls, creating a binary tree.

**Visual: Recursion tree for fibonacci(5) - WITHOUT memoization**

```
                    fib(5) 🔴
                   /      \
          fib(4) 🔵      fib(3) 🟡
             /      \    /      \
    fib(3) 🟢  fib(2)🟣 fib(2)🟣 fib(1)⚪
        /  \    /  \   /  \
fib(2)🟣 f(1)⚪ f(1)⚪f(0)⚪ f(1)⚪f(0)⚪
   /  \
fib(1)⚪ fib(0)⚪

🔴 = Calculated 1 time
🔵 = Calculated 1 time
🟡 = Calculated 2 times! ⚠️
🟢 = Calculated 2 times! ⚠️
🟣 = Calculated 3 times! ⚠️⚠️
⚪ = Calculated 5+ times! ⚠️⚠️⚠️

Notice: fib(3) is calculated TWICE!
        fib(2) is calculated THREE times!
        fib(1) is calculated FIVE times!
        This is why it's O(2^n) without memoization!
```

**Visual: With memoization (O(n))**

```
                    fib(5) 🔴
                   /      \
          fib(4) 🔵      fib(3) 🟢 ← ✅ Cached!
             /      \
    fib(3) 🟢  fib(2) 🟡 ← ✅ Cached!
        /  \
fib(2) 🟡  fib(1) ⚪ ← ✅ Cached!
   /  \
fib(1) ⚪ fib(0) ⚪

🔴 = Computed and cached
🔵 = Computed and cached
🟢 = Retrieved from memo (no recompute!)
🟡 = Retrieved from memo (no recompute!)
⚪ = Retrieved from memo (no recompute!)

Each value computed only ONCE = O(n) time!
Memo stores: {2: 1, 3: 2, 4: 3, 5: 5}
✅ = Cache hit (saves computation)
```

**Key insight**
The recursion tree grows exponentially. Without optimization, this is O(2^n) time
because we recalculate the same values many times. Memoization stores computed
values to avoid recalculation.

**Interview narrative**
"This is two-branch recursion. Each call creates two sub-problems, leading to
exponential growth. However, many sub-problems overlap. I can optimize with
memoization to cache results, reducing time from O(2^n) to O(n)."

**Time and space**

- Time: O(2^n) without memoization, O(n) with memoization
- Space: O(n) - call stack depth

**Code snippet**

```python
def fibonacci(n):
    # Base case
    if n <= 1:
        return n

    # Two-branch recursion
    return fibonacci(n - 1) + fibonacci(n - 2)

# Optimized with memoization
def fibonacci_memo(n, memo={}):
    if n <= 1:
        return n
    if n in memo:
        return memo[n]  # Use cached value
    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]
```

**Full runnable code**
See `code/03_recursion/fibonacci.py`.

---

## Converting Iterative to Recursive

**Concept in plain English**
Many problems can be solved both iteratively (with loops) and recursively (with function calls). Converting iterative solutions to recursive ones helps you think about problems differently and is often more elegant. The key is identifying what the loop is doing and replacing it with recursive calls.

**Visual: Iterative vs Recursive Pattern**

```
Iterative (Loop):
def sum_array_iterative(arr):
    total = 0
    for i in range(len(arr)):  ← Loop variable
        total += arr[i]        ← Accumulate result
    return total

Recursive (Function calls):
def sum_array_recursive(arr, i=0):
    if i == len(arr):          ← Base case (loop end condition)
        return 0
    return arr[i] + sum_array_recursive(arr, i+1)  ← Recursive call (next iteration)
```

**Key Conversion Steps**

1. **Identify the loop**: What is the loop iterating over?
2. **Identify loop variables**: What variables change each iteration?
3. **Convert loop variable to parameter**: Pass loop state as function parameters
4. **Base case = loop end condition**: When does the loop stop?
5. **Recursive case = loop body**: What happens in each iteration?

**When to Use Each Approach**

**Use Iteration When:**

- Simple linear processing
- Space efficiency matters (recursion uses call stack)
- Tail recursion not optimized (some languages)
- Problem naturally fits loops

**Use Recursion When:**

- Problem has recursive structure (trees, graphs)
- Solution is more elegant/readable
- Divide-and-conquer approach
- Backtracking needed

**Visual: Comparison Table**

| Aspect         | Iterative       | Recursive                      |
| -------------- | --------------- | ------------------------------ |
| Space          | O(1) usually    | O(n) call stack                |
| Readability    | Straightforward | More elegant for some problems |
| Stack overflow | No risk         | Risk with deep recursion       |
| Natural fit    | Loops, arrays   | Trees, graphs, divide-conquer  |

**Interview narrative**
"When converting iterative to recursive, I identify what the loop is doing and replace it with function calls. The loop variable becomes a parameter, the loop end condition becomes the base case, and the loop body becomes the recursive case. Recursion is often more elegant for tree/graph problems, but iteration is more space-efficient for simple loops."

**Full runnable code**
See `code/03_recursion/fibonacci.py` for both iterative and recursive versions.
