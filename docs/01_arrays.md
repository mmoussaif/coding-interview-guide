# Arrays

Arrays are the most fundamental data structure. Understanding how they work in memory is crucial for understanding all other data structures.

---

## RAM (Memory)

**Concept in plain English**
RAM stores values at numeric addresses. Arrays use contiguous addresses so we
can jump to any index in constant time.

**Visual: How arrays are stored in RAM**

```
Memory Addresses:  1000    1004    1008    1012    1016
                    |       |       |       |       |
Array:            [  1  ] [  3  ] [  5  ] [  ?  ] [  ?  ]
                    |       |       |       |       |
Index:               0       1       2       3       4
                   🔵      🟢      🔴      ⚪      ⚪

🔵 = Index 0 (accessed in O(1))
🟢 = Index 1 (accessed in O(1))
🔴 = Index 2 (accessed in O(1))
⚪ = Empty/unused slots

Each integer takes 4 bytes, so addresses are 4 bytes apart.
To access arr[2], computer calculates: start_address + (2 * 4) = 1008
This is O(1) - instant access!
```

**Why it matters**
Understanding contiguous memory explains why arrays have O(1) access but
inserting in the middle is costly - we must shift elements to maintain
contiguity.

**Code snippet**

```python
arr = [1, 3, 5]
print(arr[0])  # constant-time access by index
```

**Full runnable code**
See `code/01_arrays/ram_demo.py`.

---

## Static Arrays

**Concept in plain English**
A static array has a fixed size. You can read or write by index, but you cannot
grow it beyond its capacity.

**Visual: Reading from array (O(1))**

```
Array: [4, 5, 6]
Index:  0  1  2

Accessing arr[1]:
  Computer knows: start_address + (1 * element_size)
  Directly jumps to that memory location
  Result: 5
  Time: O(1) - instant!
```

**Visual: Inserting in middle (O(n))**

```
Before: [4, 5, 6, _, _]  (length=3, capacity=5)
        Want to insert 8 at index 1
        🔵 🟢 🔴 ⚪ ⚪

Step 1: Shift elements right to make room
        [4, 5, 5, 6, _]  (shifted 5 and 6 right)
        🔵 🟢 🟢 🔴 ⚪
              ↑
        Elements that moved

Step 2: Insert new value
        [4, 8, 5, 6, _]  (inserted 8 at index 1)
        🔵 🟡 🟢 🔴 ⚪
            ↑
        New element inserted

🟡 = New element being inserted
🟢🔴 = Elements that had to shift (costs O(n))

Why O(n)? We had to shift 2 elements (n-1 elements in worst case)
```

**Visual: Deleting from middle (O(n))**

```
Before: [4, 5, 6, _, _]  (length=3)
        Want to delete element at index 1 (value 5)
        🔵 🟢 🔴 ⚪ ⚪
            ↑
        Element to delete

Step 1: Shift elements left to fill gap
        [4, 6, 6, _, _]  (shifted 6 left)
        🔵 🔴 🔴 ⚪ ⚪
            ↑
        Element that moved

Step 2: Clear last position (optional)
        [4, 6, 0, _, _]  (length becomes 2)
        🔵 🔴 ⚪ ⚪ ⚪

🟢 = Element being deleted
🔴 = Elements that had to shift (costs O(n))
⚪ = Cleared/empty positions

Why O(n)? We had to shift 1 element (n-1 elements in worst case)
```

**Key operations**

- Read by index: O(1) - direct memory access
- Traverse: O(n) - must visit each element
- Insert/Delete middle: O(n) due to shifting

**Interview narrative**
"Arrays give me O(1) access, but insertions and deletions in the middle cost
O(n) because elements must shift to maintain contiguous memory layout."

**Code snippet**

```python
def remove_middle(arr, i, length):
    for idx in range(i + 1, length):
        arr[idx - 1] = arr[idx]  # Shift left
    arr[length - 1] = 0  # optional clear
```

**Full runnable code**
See `code/01_arrays/static_array_ops.py`.

---

## Dynamic Arrays

**Concept in plain English**
A dynamic array grows by allocating a bigger array and copying elements when it
runs out of space. We double the capacity to keep amortized time O(1).

**Visual: Resizing process**

```
Initial: capacity=2, length=0
  [⚪, ⚪]

Add 1:   capacity=2, length=1
  [🟢, ⚪]

Add 2:   capacity=2, length=2  ← FULL! 🔴
  [🟢, 🟢]

Resize:  capacity=4, length=2  ← Doubled! 🟡
  [🟢, 🟢, ⚪, ⚪]  (copied from old array)
   ↑   ↑
  Copied elements

Add 3:   capacity=4, length=3
  [🟢, 🟢, 🔵, ⚪]

Add 4:   capacity=4, length=4  ← FULL again! 🔴
  [🟢, 🟢, 🔵, 🔵]

Resize:  capacity=8, length=4  ← Doubled again! 🟡
  [🟢, 🟢, 🔵, 🔵, ⚪, ⚪, ⚪, ⚪]
   ↑   ↑   ↑   ↑
  All copied elements

🟢 = Original elements
🔵 = New elements added
🟡 = Resize operation (O(n) cost)
🔴 = Array full (triggers resize)
⚪ = Empty slots
```

**Visual: Why doubling works (amortized O(1))**

```
To reach size 8, we did:
  - 1 copy (size 1→2)
  - 2 copies (size 2→4)
  - 4 copies (size 4→8)
  Total: 1+2+4 = 7 copies for 8 elements

Pattern: Last resize cost = sum of all previous costs
This means: amortized cost per element = O(1)
```

**Key operations**

- Append: O(1) amortized - occasionally O(n) resize, but average is O(1)
- Insert/Delete middle: O(n) - same as static arrays

**Interview narrative**
"Appends are usually O(1), but occasionally we pay O(n) to resize. By
doubling capacity, the resize cost is amortized across all operations, keeping
average append time at O(1) amortized."

**Code snippet**

```python
def push_back(arr, length, capacity, value):
    if length == capacity:
        capacity *= 2  # Double capacity
        new_arr = [0] * capacity
        for i in range(length):
            new_arr[i] = arr[i]  # Copy elements
        arr = new_arr
    arr[length] = value
    return arr, length + 1, capacity
```

**Full runnable code**
See `code/01_arrays/dynamic_array.py`.
