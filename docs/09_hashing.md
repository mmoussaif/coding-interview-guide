
### 24) Hash Usage

**Concept in plain English**
Hash maps and hash sets implement the Map and Set interfaces using hashing. Hash maps store
key-value pairs with O(1) average-time operations. Hash sets store unique keys only. They're
unordered (unlike TreeMap/TreeSet) but faster. When you see "unique", "count", or "frequency"
in a problem, think hash map/set!

**Note on Terminology**

- **Dictionary** = **HashMap** = **Hash Table** - These are all the same concept!
  - Python: `dict`
  - Java: `HashMap`
  - JavaScript: `Object` or `Map`
  - C++: `unordered_map`
- All refer to key-value pairs with O(1) average operations
- Interviewers may use any of these terms interchangeably

**Visual: Set vs Map**

```
HashSet (keys only):
{"alice", "brad", "collin"}
- Unique values only
- Fast membership check

HashMap (key-value pairs):
{"alice": 123, "brad": 345, "collin": 678}
- Maps keys to values
- Fast lookup by key
```

**Motivation: When to Use Hash Maps**

**Visual: Operation Comparison**

| Operation         | TreeMap  | HashMap    | Array      |
| ----------------- | -------- | ---------- | ---------- |
| Insert            | O(log n) | O(1) avg ✓ | O(n)       |
| Remove            | O(log n) | O(1) avg ✓ | O(n)       |
| Search            | O(log n) | O(1) avg ✓ | O(log n)\* |
| Inorder Traversal | O(n)     | -          | -          |

\*Array: O(log n) if sorted, O(n) if unsorted

**Key trade-offs**

- **TreeMap**: Ordered (sorted keys), O(log n) operations
- **HashMap**: Unordered, O(1) average operations ✓
- **Array**: Ordered, O(n) insert/remove

**Visual: TreeMap vs HashMap**

```
TreeMap (ordered):
{"alice": 123, "brad": 345, "collin": 678}
Keys sorted alphabetically ✓
Iterate in order: O(n)

HashMap (unordered):
{"collin": 678, "alice": 123, "brad": 345}
Keys in random order ❌
Iterate: O(n) but unsorted
To sort: O(n log n) ❌
```

**Frequency Counting: The Killer Use Case**

Hash maps excel at counting frequencies. Perfect for problems with "count" or "frequency".

**Visual: Counting Name Frequencies**

```
Input array: ["alice", "brad", "collin", "brad", "dylan", "kim"]

Process:
1. "alice" → Not in map → Add {"alice": 1}
2. "brad" → Not in map → Add {"alice": 1, "brad": 1}
3. "collin" → Not in map → Add {"alice": 1, "brad": 1, "collin": 1}
4. "brad" → Already in map → Increment {"alice": 1, "brad": 2, "collin": 1}
5. "dylan" → Not in map → Add {"alice": 1, "brad": 2, "collin": 1, "dylan": 1}
6. "kim" → Not in map → Add {"alice": 1, "brad": 2, "collin": 1, "dylan": 1, "kim": 1}

Result:
Key      | Value
---------|------
alice    | 1
brad     | 2
collin   | 1
dylan    | 1
kim      | 1
```

**Code snippet: Frequency Counting**

```python
def count_frequency(arr):
    """
    Count frequency of each element using hash map.

    Algorithm:
    1. Iterate through array
    2. For each element:
       - If not in map: add with count 1
       - If in map: increment count
    3. Return frequency map

    Time: O(n) - single pass through array
    Space: O(n) - store unique elements
    """
    count_map = {}

    for item in arr:
        if item not in count_map:
            count_map[item] = 1  # First occurrence
        else:
            count_map[item] += 1  # Increment frequency

    return count_map

# Shorter version using get() with default
def count_frequency_short(arr):
    count_map = {}
    for item in arr:
        count_map[item] = count_map.get(item, 0) + 1
    return count_map
```

**Visual: Why HashMap is Faster for Counting**

```
TreeMap approach:
For each element:
  - Insert/search: O(log n)
  - Total: O(n log n) ❌

HashMap approach:
For each element:
  - Insert/search: O(1) average
  - Total: O(n) ✓

Example with n=1000:
- TreeMap: 1000 * log(1000) ≈ 10,000 operations
- HashMap: 1000 * 1 = 1,000 operations
10x faster! ✓
```

**When to Use Hash Maps/Sets**

**Keywords that suggest hashing:**

- "unique" → HashSet
- "count" → HashMap
- "frequency" → HashMap
- "appears X times" → HashMap
- "no duplicates" → HashSet

**Common patterns:**

1. **Frequency counting**: Count occurrences of elements
2. **Lookup optimization**: O(1) instead of O(n) search
3. **Duplicate detection**: Check if element exists
4. **Two Sum pattern**: Store complements for O(1) lookup

**Time and space**

- **Time**: O(1) average for insert, remove, search
  - Worst case: O(n) if all keys hash to same bucket (rare)
  - Interview assumption: O(1) constant time
- **Space**: O(n) where n is number of unique keys

**Interview narrative**
"Hash maps provide O(1) average-time operations for insert, remove, and search, making them
ideal for frequency counting and fast lookups. Unlike TreeMap, they're unordered, but the
speed advantage is worth it. When I see 'count', 'frequency', or 'unique' in a problem, I
immediately think hash map or hash set. For frequency counting, I iterate once, checking if
the key exists and incrementing its count - O(n) time total."

**Full runnable code**
See `code/09_hashing/hashing.py`.

---

**Hash Implementation**

**Concept in plain English**
Hash maps are implemented using arrays with a hash function that converts keys to array indices.
We handle collisions (multiple keys mapping to same index) using chaining or open addressing.
When the array gets half full, we resize and rehash all elements. Understanding this helps with
systems design and distributed systems, though you rarely implement from scratch in interviews.

**Visual: Hash Map Structure**

```
HashMap under the hood:
Array: [None, None, None, None, ...]
         ↓     ↓     ↓     ↓
       Index: 0     1     2     3

Key-value pairs:
"Alice" → hash("Alice") → index → store ("Alice", "NYC")
"Brad" → hash("Brad") → index → store ("Brad", "Chicago")
```

**Hash Function**

**Visual: How Hash Function Works**

```
Key: "Alice"

Step 1: Convert each character to ASCII
  'A' = 65
  'l' = 108
  'i' = 105
  'c' = 99
  'e' = 101

Step 2: Sum ASCII codes
  65 + 108 + 105 + 99 + 101 = 478

Step 3: Use modulo to get valid index
  Array size = 2
  478 % 2 = 0
  Store at index 0 ✓
```

**Key insight**
Hash function: converts key → integer → array index using modulo. Same key always produces
same index (deterministic). Different keys may produce same index (collision).

**Code snippet: Hash Function**

```python
def hash(self, key):
    """
    Convert key to array index.

    Algorithm:
    1. Sum ASCII codes of all characters
    2. Use modulo to get valid index

    Same key → same index (deterministic)
    Different keys → may collide (same index)
    """
    index = 0
    for c in key:
        index += ord(c)  # Get ASCII code
    return index % self.capacity  # Valid index
```

**Resizing and Rehashing**

**Visual: When to Resize**

```
HashMap state:
Capacity: 2
Size: 0 (empty)

Insert "Alice": size = 1
  Capacity: 2, Size: 1
  Load factor: 1/2 = 0.5 (half full)
  → Resize before next insert! ✓

After resize:
Capacity: 4 (doubled)
Size: 1
Rehash "Alice" to new position
```

**Key insight**
Resize when array is half full (load factor = 0.5) to minimize collisions. Double capacity,
then rehash all existing elements because their positions change with new capacity.

**Visual: Rehashing Process**

```
Before resize (capacity = 2):
"Alice" → hash("Alice") = 478 % 2 = 0
Array: [("Alice", "NYC"), None]

After resize (capacity = 4):
"Alice" → hash("Alice") = 478 % 4 = 2
Array: [None, None, ("Alice", "NYC"), None]

Position changed! Must rehash all elements.
```

**Collisions**

**Visual: Collision Example**

```
Array capacity: 8
"Alice" → hash = 478 % 8 = 6 → Index 6 ✓
"Collin" → hash = 33 % 8 = 1 → Index 1 ✓
"Brad" → hash = 27 % 8 = 3 → Index 3 ✓

Wait, let's recalculate:
"Collin": C(67) + o(111) + l(108) + l(108) + i(105) + n(110) = 609
609 % 8 = 1 ✓

But what if "Collin" also hashes to 6?
"Collin" → hash = 609 % 8 = 1 (different)
But if it was 614 % 8 = 6 → Collision with "Alice"!
```

**Two Collision Resolution Strategies**

**1. Chaining (Linked Lists)**

**Visual: Chaining**

```
Index 6: ["Alice" → "NYC"] → ["Collin" → "Seattle"]
         (Linked list of pairs)

Lookup "Collin":
1. Hash to index 6
2. Traverse linked list at index 6
3. Find "Collin" → return "Seattle"

Time: O(1) average, O(n) worst (all keys collide)
```

**2. Open Addressing (Linear Probing)**

**Visual: Open Addressing**

```
Array: [None, None, None, None, None, None, None, None]
        0     1     2     3     4     5     6     7

Insert "Alice" → index 6
Array: [None, None, None, None, None, None, ("Alice", "NYC"), None]

Insert "Collin" → index 6 (collision!)
  Try index 7 → Empty ✓
Array: [None, None, None, None, None, None, ("Alice", "NYC"), ("Collin", "Seattle")]

Lookup "Collin":
1. Hash to index 6
2. Check index 6 → "Alice" (not "Collin")
3. Check next index 7 → "Collin" ✓

Time: O(1) average, O(n) worst
```

**Key insight**
Chaining stores multiple pairs at same index using linked lists. Open addressing finds next
available slot. Chaining is simpler; open addressing is more efficient with few collisions
but limited by array size.

**Code Implementation: Open Addressing**

**Visual: Pair Class**

```python
class Pair:
    """Stores key-value pair."""
    def __init__(self, key, val):
        self.key = key
        self.val = val
```

**Code snippet: HashMap with Open Addressing**

```python
class HashMap:
    def __init__(self):
        self.size = 0  # Number of key-value pairs
        self.capacity = 2  # Array size
        self.map = [None, None]  # Array of Pairs

    def hash(self, key):
        """Convert key to array index."""
        index = 0
        for c in key:
            index += ord(c)
        return index % self.capacity

    def get(self, key):
        """
        Get value for key.

        Algorithm:
        1. Hash key to get starting index
        2. Check if key matches
        3. If not, check next index (open addressing)
        4. Wrap around using modulo
        """
        index = self.hash(key)

        while self.map[index] != None:
            if self.map[index].key == key:
                return self.map[index].val
            index += 1
            index = index % self.capacity  # Wrap around
        return None

    def put(self, key, val):
        """
        Insert or update key-value pair.

        Algorithm:
        1. Hash key to get starting index
        2. Three cases:
           a. Index is vacant → insert
           b. Index has same key → update
           c. Index has different key → try next (open addressing)
        3. Resize if half full
        """
        index = self.hash(key)

        while True:
            if self.map[index] == None:
                # Vacant slot → insert
                self.map[index] = Pair(key, val)
                self.size += 1
                if self.size >= self.capacity // 2:
                    self.rehash()  # Resize before next insert
                return
            elif self.map[index].key == key:
                # Same key → update value
                self.map[index].val = val
                return

            # Collision → try next index
            index += 1
            index = index % self.capacity

    def rehash(self):
        """
        Resize array and rehash all elements.

        Algorithm:
        1. Double capacity
        2. Create new array
        3. Rehash all existing pairs (positions change!)
        """
        self.capacity = 2 * self.capacity
        new_map = [None] * self.capacity

        old_map = self.map
        self.map = new_map
        self.size = 0

        # Rehash all existing pairs
        for pair in old_map:
            if pair:
                self.put(pair.key, pair.val)
```

**Visual: Why Prime Size?**

```
Why use prime capacity?

Example: Capacity = 8 (composite)
  Keys: 16, 24, 32, 40, ...
  All hash to: 16 % 8 = 0, 24 % 8 = 0, 32 % 8 = 0
  → Many collisions! ❌

Example: Capacity = 7 (prime)
  Keys: 16, 24, 32, 40, ...
  Hash to: 16 % 7 = 2, 24 % 7 = 3, 32 % 7 = 4
  → Better distribution! ✓

Prime numbers reduce collisions because they're only
divisible by 1 and themselves.
```

**Time Complexity**

| Operation | Average | Worst Case |
| --------- | ------- | ---------- |
| Insert    | O(1)    | O(n)       |
| Remove    | O(1)    | O(n)       |
| Search    | O(1)    | O(n)       |

**Key insight**
Average case is O(1) with good hash function and low collisions. Worst case O(n) happens
when all keys collide (bad hash function or malicious input).

**Interview narrative**
"Hash maps use arrays with a hash function converting keys to indices. We handle collisions
using chaining (linked lists) or open addressing (next available slot). When half full, we
resize and rehash all elements since positions change. Average operations are O(1), but worst
case is O(n) if all keys collide. Prime capacity helps reduce collisions."

**Full runnable code**
See `code/09_hashing/hashing.py` for complete implementation.

---

