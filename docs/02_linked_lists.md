# Linked Lists

Linked lists store data in nodes connected by pointers. Unlike arrays, nodes are not stored contiguously in memory, which allows efficient insertions and deletions but slower access.

---

## Singly Linked Lists

**Concept in plain English**
Each node stores a value and a pointer to the next node. Nodes are not stored
contiguously in memory, so we can't jump directly to an index like arrays.

**Visual: Linked list structure**

```
Memory Layout (not contiguous!):
  Address 1000:  [val: "red", next: → 2000]    🔴
  Address 2000:  [val: "blue", next: → 3000]   🔵
  Address 3000:  [val: "green", next: → None]  🟢

Visual Representation:
  head → [🔴 red] → [🔵 blue] → [🟢 green] → None
          ↑         ↑          ↑
        Node1     Node2      Node3

🔴 = First node (head)
🔵 = Middle node
🟢 = Last node (tail)
→ = Pointer to next node
```

**Visual: Traversal**

```
Start: head → [🔴 red] → [🔵 blue] → [🟢 green] → None
       ↑
       cur (current pointer)

Step 1: cur = cur.next
        head → [🔴 red] → [🔵 blue] → [🟢 green] → None
                ↑
                cur

Step 2: cur = cur.next
        head → [🔴 red] → [🔵 blue] → [🟢 green] → None
                        ↑
                        cur

Step 3: cur = cur.next
        head → [🔴 red] → [🔵 blue] → [🟢 green] → None
                                ↑
                                cur

Step 4: cur = None (stop!) ⚪

🟡 = Current pointer position
🔴🔵🟢 = Nodes being traversed
⚪ = End of list
```

**Visual: Insertion (O(1) with node reference)**

```
Before:  [🔴 red] → [🔵 blue] → [🟢 green] → None
                    ↑
            Want to insert "🟡 yellow" after blue

After:   [🔴 red] → [🔵 blue] → [🟡 yellow] → [🟢 green] → None
                    ↑           ↑
            Just update pointers! O(1) time

🔴 = Existing node
🔵 = Node we're inserting after
🟡 = New node being inserted
🟢 = Node that was after blue (now after yellow)
```

**Key operations**

- Access/Search: O(n) - must traverse from head
- Insert/Delete with node reference: O(1) - just update pointers

**Interview narrative**
"Linked lists trade fast insertions for slower access. I can insert in O(1) if
I have a node reference, but accessing by index requires O(n) traversal from
the head."

**Code snippet**

```python
class ListNode:
    def __init__(self, val):
        self.val = val
        self.next = None

def traverse(head):
    cur = head
    while cur:
        cur = cur.next
```

**Full runnable code**
See `code/02_linked_lists/singly_linked_list.py`.

---

## Doubly Linked Lists

**Concept in plain English**
Each node has both next and prev pointers, so we can traverse forward and back.

**Key operations**

- Insert/Delete with node reference: O(1)
- Access/Search: O(n)

**Interview narrative**
"A doubly linked list gives me efficient edits with the ability to traverse in
both directions."

**Code snippet**

```python
node.prev = prev_node
node.next = next_node
```

**Full runnable code**
See `code/02_linked_lists/singly_linked_list.py`.
