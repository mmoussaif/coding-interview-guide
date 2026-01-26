# Sorting

Sorting algorithms arrange elements in a specific order. Different algorithms have different time complexities and use cases.

---

## Insertion Sort

**Concept in plain English**
Insertion sort builds a sorted portion from left to right. For each element, it
inserts it into the correct position in the sorted portion by shifting larger
elements right.

**Key insight**
Like sorting cards in your hand - pick up each card and insert it where it belongs.
If array is already sorted, inner loop never runs = O(n) best case!

**Interview narrative**
"Insertion sort is simple and works well for small or nearly-sorted arrays. It's
O(n²) worst case but O(n) for already-sorted input. It's stable and in-place,
making it useful when data is mostly sorted."

**Time and space**

- Time: O(n²) worst/average, O(n) best (already sorted)
- Space: O(1) - in-place sorting

**Code snippet**

```python
def insertion_sort(arr):
    # Start from index 1 (first element is "sorted")
    for i in range(1, len(arr)):
        j = i - 1
        # Shift elements right until correct position
        while j >= 0 and arr[j + 1] < arr[j]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]
            j -= 1
    return arr
```

**Full runnable code**
See `code/04_sorting/insertion_sort.py`.

---

## Merge Sort

**Concept in plain English**
Merge sort uses divide-and-conquer: split the array in half, sort each half
recursively, then merge the sorted halves together.

**Key insight**
The merge step uses two pointers to combine sorted arrays efficiently. This is
stable and always O(n log n).

**Interview narrative**
"Merge sort is a divide-and-conquer algorithm. I split in half, sort recursively,
then merge. It's O(n log n) in all cases and stable, but requires O(n) extra space."

**Time and space**

- Time: O(n log n) - always
- Space: O(n) - temporary arrays for merging

**Code snippet**

```python
def merge_sort(arr, s, e):
    # Base case: array of size 1 is sorted
    if e - s + 1 <= 1:
        return arr

    m = (s + e) // 2
    # Sort left and right halves
    merge_sort(arr, s, m)
    merge_sort(arr, m + 1, e)
    # Merge sorted halves
    merge(arr, s, m, e)
    return arr

def merge(arr, s, m, e):
    L = arr[s:m+1]
    R = arr[m+1:e+1]
    i = j = 0
    k = s

    # Merge using two pointers
    while i < len(L) and j < len(R):
        if L[i] <= R[j]:
            arr[k] = L[i]
            i += 1
        else:
            arr[k] = R[j]
            j += 1
        k += 1

    # Copy remaining elements
    while i < len(L):
        arr[k] = L[i]
        i += 1
        k += 1
    while j < len(R):
        arr[k] = R[j]
        j += 1
        k += 1
```

**Full runnable code**
See `code/04_sorting/insertion_sort.py`.

---

## Quick Sort

**Concept in plain English**
Quick sort picks a pivot, partitions the array so elements smaller than pivot are
on the left and larger on the right, then recursively sorts each side.

**Key insight**
The partition step does the sorting work - no merge needed. Performance depends on
pivot choice. Best case: pivot is median (splits evenly). Worst case: pivot is
always min/max (one side empty).

**Interview narrative**
"Quick sort is divide-and-conquer with partitioning. I pick a pivot, partition
around it, then recurse on both sides. Average case is O(n log n), but worst case
is O(n²) if pivot is always smallest/largest. Randomized pivot selection helps
avoid worst case."

**Time and space**

- Time: O(n log n) average, O(n²) worst case
- Space: O(log n) - recursion stack depth

**Code snippet**

```python
def quick_sort(arr, s, e):
    # Base case
    if e - s + 1 <= 1:
        return arr

    pivot = arr[e]
    left = s

    # Partition: elements < pivot on left
    for i in range(s, e):
        if arr[i] < pivot:
            arr[left], arr[i] = arr[i], arr[left]
            left += 1

    # Place pivot in correct position
    arr[left], arr[e] = arr[e], arr[left]

    # Recursively sort left and right sides
    quick_sort(arr, s, left - 1)
    quick_sort(arr, left + 1, e)
    return arr
```

**Full runnable code**
See `code/04_sorting/insertion_sort.py`.

---

## Bucket Sort

**Concept in plain English**
Bucket sort works when values are in a limited, known range. Create a "bucket"
(count array) for each possible value, count frequencies, then overwrite the
array in sorted order.

**Key insight**
Even though there's a nested loop, it's O(n) not O(n²). The inner loop only
runs as many times as the count for each value, and all counts sum to n.

**Interview narrative**
"Bucket sort is O(n) but only works when values are in a known range like 0-2.
I count frequencies in one pass, then write values back. The nested loop is O(n)
because the inner loop runs exactly as many times as elements exist - it's not
O(n²). It's not stable since we overwrite the array."

**Time and space**

- Time: O(n) - nested loops don't mean O(n²) here!
- Space: O(k) - where k is the number of distinct values

**Code snippet**

```python
def bucket_sort(arr):
    # Assuming arr only contains 0, 1, or 2 (Sort Colors)
    counts = [0, 0, 0]

    # Count frequency of each value
    for n in arr:
        counts[n] += 1

    # Overwrite array in sorted order
    i = 0
    for val in range(len(counts)):
        for j in range(counts[val]):  # Inner loop runs counts[val] times
            arr[i] = val
            i += 1
    return arr
```

**Full runnable code**
See `code/04_sorting/insertion_sort.py`.
