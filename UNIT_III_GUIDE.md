# 📘 Unit III: States, Events, Hooks, and Side Effects in React
### Complete Beginner to Advanced Masterclass & Reference Manual

---

## 📑 Table of Contents

1. [Architectural Overview: The React Mental Model](#1-architectural-overview-the-react-mental-model)
2. **Part 1: States and Events**
   - [2.1 Event Handling Mechanisms in React](#21-event-handling-mechanisms-in-react)
   - [2.2 Local State Management Using `useState`](#22-local-state-management-using-usestate)
   - [2.3 State Update Behavior & Batching Mechanics](#23-state-update-behavior--batching-mechanics)
   - [2.4 Re-render Triggers & Optimization Awareness](#24-re-render-triggers--optimization-awareness)
   - [2.5 Derived State Concepts](#25-derived-state-concepts)
   - [2.6 State Management Best Practices](#26-state-management-best-practices)
3. **Part 2: Hooks and Side Effects**
   - [3.1 The Rules of Hooks & Internal Architecture](#31-the-rules-of-hooks--internal-architecture)
   - [3.2 Built-in Hooks Overview](#32-built-in-hooks-overview)
   - [3.3 Managing Side Effects Using `useEffect`](#33-managing-side-effects-using-useeffect)
   - [3.4 Dependency Array Semantics & Effect Cleanup](#34-dependency-array-semantics--effect-cleanup)
   - [3.5 Shared State with `useContext`](#35-shared-state-with-usecontext)
   - [3.6 Performance Optimization: `useCallback`, `useMemo`, and `React.memo`](#36-performance-optimization-usecallback-usememo-and-reactmemo)
   - [3.7 Custom Hooks for Logic Reuse](#37-custom-hooks-for-logic-reuse)
   - [3.8 Common Pitfalls, Stale Closures & Anti-Patterns](#38-common-pitfalls-stale-closures--anti-patterns)
4. [Self-Assessment & Interview Mastery Questions](#4-self-assessment--interview-mastery-questions)

---

# 1. Architectural Overview: The React Mental Model

To understand state, events, and hooks, you must first understand how React renders a screen. A React component is a pure JavaScript function that takes **Props and State** as inputs and produces **JSX (Virtual DOM descriptors)** as output.

### The React Execution Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│ 1. TRIGGER PHASE                                            │
│    • Initial Mount                                          │
│    • State Setter called (`setState`)                       │
│    • Context Provider value changed                         │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. RENDER PHASE (Pure JS, no DOM changes)                   │
│    • React calls your component function.                   │
│    • Creates new Virtual DOM tree.                          │
│    • Reconciliation / Diffing: Compares new VDOM to old.    │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. COMMIT PHASE (DOM Mutation)                              │
│    • React applies ONLY the minimal diff to real DOM.       │
│    • Browser repaints the screen.                           │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. PASSIVE EFFECTS PHASE (useEffect)                        │
│    • Cleanup functions from previous render run first.      │
│    • useEffect callbacks execute asynchronously.            │
└─────────────────────────────────────────────────────────────┘
```

---

# PART 1: STATES AND EVENTS

---

## 2.1 Event Handling Mechanisms in React

### 1. Beginner: How React Events Differ from HTML
In standard HTML:
```html
<!-- HTML: lower case, takes a string of JS code -->
<button onclick="handleClick()">Click Me</button>
```

In React (JSX):
```jsx
// React: camelCase, takes a function reference
<button onClick={handleClick}>Click Me</button>
```

#### The Golden Rule of Handler Passing:
- ✅ **Pass the function reference:** `onClick={handleClick}`
- ❌ **Do NOT call the function immediately:** `onClick={handleClick()}` *(This invokes `handleClick` during render, causing unintended executions and potential infinite render loops).*

---

### 2. Intermediate: Passing Arguments & SyntheticEvent

#### Passing Arguments to Handlers
When you need to pass an identifier or payload to a handler, wrap it in an inline arrow function:
```jsx
function ItemList() {
  const handleDelete = (id, event) => {
    console.log(`Deleting item ${id}`);
    console.log(`Native event type: ${event.type}`);
  };

  return (
    <ul>
      {/* Passing arguments with arrow function wrapper */}
      <button onClick={(e) => handleDelete(101, e)}>Delete #101</button>
    </ul>
  );
}
```

#### What is `SyntheticEvent`?
React does not attach events directly to individual DOM nodes. Instead, React wraps the browser's native event in a cross-browser abstraction called `SyntheticEvent`.

- **Cross-Browser Normalization**: Normalizes differences between Chrome, Firefox, Safari, and Edge (e.g., mouse coordinates, touch events, keyboard keys).
- **Identical Interface**: Exposes the standard W3C event properties and methods:
  - `e.preventDefault()`: Prevents browser defaults (like page reload on form submit).
  - `e.stopPropagation()`: Stops event bubbling up the DOM hierarchy.
  - `e.target`: The element that initiated the event.
  - `e.currentTarget`: The element to which the handler is attached.
  - `e.nativeEvent`: Gives direct access to the underlying browser event if needed.

> [!NOTE]
> **React 17+ Event Delegation Architecture:**
> In React 16 and earlier, React attached all synthetic event listeners at the `document` level.
> In React 17 and React 18, React attaches all event listeners to the **root DOM container** (`document.getElementById('root')`). This makes embedding multiple React trees inside micro-frontends or legacy applications safe without event collision.

---

### 3. Advanced: Bubbling, Capturing & Native vs Synthetic Timing

React follows the standard DOM event phases:
1. **Capturing Phase**: Descends from the root down to the target element. To listen here, append `Capture` to the event name: `onClickCapture`.
2. **Target Phase**: Reaches the target node.
3. **Bubbling Phase**: Ascends from the target element back up to the root. Standard `onClick` listens in this phase.

```jsx
function NestedEvents() {
  return (
    <div 
      onClickCapture={() => console.log("1. Outer Capture (runs first)")}
      onClick={() => console.log("4. Outer Bubble (runs last)")}
    >
      <button 
        onClickCapture={() => console.log("2. Inner Capture")}
        onClick={(e) => {
          console.log("3. Inner Bubble");
          // e.stopPropagation(); // Uncomment to stop step 4 from running
        }}
      >
        Click Me
      </button>
    </div>
  );
}
```

---

## 2.2 Local State Management Using `useState`

State is a component's private, reactive memory. When a component's state changes, React automatically re-invokes the component function to generate the updated UI.

### 1. Anatomy and Fundamentals
```jsx
import { useState } from 'react';

function Counter() {
  // useState returns an array with exactly two elements:
  // [0]: Current state value
  // [1]: Setter function to update the state
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

### 2. Lazy Initial State (Performance Pattern)
If your initial state requires heavy computation (e.g., reading from `localStorage`, parsing large JSON, or calculating complex mathematical values):

```jsx
// ❌ BAD: JSON.parse runs on EVERY re-render, wasting CPU cycles
const [todos, setTodos] = useState(
  JSON.parse(localStorage.getItem('my_todos')) || []
);

// ✅ GOOD (Lazy Initialization): Pass a function. 
// React will execute this callback ONLY ONCE during initial mount!
const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem('my_todos');
  return saved ? JSON.parse(saved) : [];
});
```

---

## 2.3 State Update Behavior & Batching Mechanics

### 1. The Core Mental Model: "State is a Snapshot"
State variables do not update in place like regular JavaScript variables. Calling `setCount(count + 1)` tells React to schedule a re-render with a new value. Inside the currently executing function, `count` remains unchanged.

```jsx
function SnapshotDemo() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    console.log(count); // ⚠️ PRINTS 0, NOT 1!
  };

  return <button onClick={handleClick}>Increment</button>;
}
```
*Why?* The function execution already evaluated `count` as `0` at the start of this render. The setter requests a new render snapshot; it does not mutate the existing variable.

---

### 2. Direct Updates vs Updater Functions (`prev => next`)

Look at this common dilemma:
```jsx
function MultipleUpdates() {
  const [count, setCount] = useState(0);

  const handleIncorrect = () => {
    // In this render, count is 0:
    setCount(count + 1); // setCount(0 + 1)
    setCount(count + 1); // setCount(0 + 1)
    setCount(count + 1); // setCount(0 + 1)
    // Result after render: count becomes 1, NOT 3!
  };

  const handleCorrect = () => {
    // Pass an updater function:
    setCount(prev => prev + 1); // 0 => 1
    setCount(prev => prev + 1); // 1 => 2
    setCount(prev => prev + 1); // 2 => 3
    // Result after render: count becomes 3!
  };
}
```
**When MUST you use updater functions?**
1. Whenever the next state depends on the immediate preceding state.
2. Inside asynchronous callbacks (`setTimeout`, `Promise`, event listeners) where the enclosed state value might be stale.

---

### 3. Automatic Batching (React 18)

**Batching** is React's mechanism of grouping multiple state updates into a single re-render to ensure optimal performance and avoid partial UI updates.

| Feature | React 17 & Older | React 18 (`createRoot`) |
| :--- | :--- | :--- |
| **React Event Handlers** (`onClick`) | Batched (1 re-render) | Batched (1 re-render) |
| **Promises & `.then()`** | NOT Batched (multiple renders) | **Automatically Batched** (1 re-render) |
| **`setTimeout` / `setInterval`** | NOT Batched (multiple renders) | **Automatically Batched** (1 re-render) |
| **Native DOM Listeners** | NOT Batched (multiple renders) | **Automatically Batched** (1 re-render) |

```jsx
function BatchingDemo() {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);

  function handleClick() {
    // In React 18, both updates inside setTimeout trigger only ONE re-render:
    setTimeout(() => {
      setCount(c => c + 1);
      setFlag(f => !f);
      // React waits until all updates in this event loop turn complete before rendering
    }, 1000);
  }
}
```

#### Opting Out of Batching (`flushSync`):
In rare scenarios where you need the DOM to update immediately before running the next line (e.g., measuring DOM height or scrolling immediately after an update):

```jsx
import { flushSync } from 'react-dom';

function ForceRender() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    flushSync(() => {
      setIsExpanded(true); // Forces React to update the real DOM synchronously!
    });
    // DOM is guaranteed to be updated right here:
    console.log(document.getElementById('content').offsetHeight);
  };
}
```

---

## 2.4 Re-render Triggers & Optimization Awareness

### 1. What Actually Triggers a Re-render?
A React component re-renders when:
1. **Its own state changes** via its setter function.
2. **Its parent component re-renders** (by default, children always re-render unless memoized).
3. **A Context value it consumes changes** via `useContext`.
4. **Its custom hook triggers a state update**.

> [!WARNING]
> **The #1 React Re-render Myth:**
> *"A component re-renders when its props change."*  
> **Reality:** A component re-renders when its parent re-renders, **even if the child's props are 100% identical!** React does not perform shallow prop checks by default for regular function components.

---

### 2. Re-render vs Real DOM Mutation
- **Re-render**: React calls your component function, recalculates JSX, and constructs a new Virtual DOM node. This is pure JavaScript execution and is extremely fast.
- **Commit / DOM Paint**: React checks if the new VDOM differs from the old VDOM. Only the actual differences are written to the browser's Real DOM.

---

### 3. Optimization Architecture: Pushing State Down & Lifting Content Up
Before reaching for `useMemo` or `React.memo`, structure your component tree so state updates don't force unrelated expensive trees to re-render.

#### Pattern A: Move State Down (Colocation)
```jsx
// ❌ BAD: Typing in the input re-renders the ExpensiveChart on every keystroke!
function Dashboard() {
  const [text, setText] = useState("");
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <ExpensiveChart />
    </div>
  );
}

// ✅ GOOD: State is isolated to the input component
function Dashboard() {
  return (
    <div>
      <SearchInput />
      <ExpensiveChart />
    </div>
  );
}
```

#### Pattern B: Lift Content Up (`children` as Props)
If an expensive component must sit inside a stateful wrapper:
```jsx
// ✅ When ParentWithState re-renders, `children` was already created by the grand-parent,
// so React skips re-rendering ExpensiveTree!
function ParentWithState({ children }) {
  const [theme, setTheme] = useState("dark");
  return (
    <div className={theme}>
      <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>Toggle</button>
      {children}
    </div>
  );
}

function App() {
  return (
    <ParentWithState>
      <ExpensiveTree />
    </ParentWithState>
  );
}
```

---

## 2.5 Derived State Concepts

**Derived State** is any value that can be computed synchronously from existing state, props, or other variables during rendering.

### The Anti-Pattern: Storing Redundant Data in State
```jsx
// ❌ BAD: Redundant state + useEffect synchronization
function ShoppingCart({ items }) {
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    // Causes an unnecessary second render and potential out-of-sync bugs!
    setTotalPrice(items.reduce((sum, item) => sum + item.price, 0));
  }, [items]);

  return <div>Total: ${totalPrice}</div>;
}
```

### The Correct Pattern: Compute on the Fly
```jsx
// ✅ GOOD: Derived state calculated directly in render
function ShoppingCart({ items }) {
  // Synchronous, guaranteed to never be stale, zero extra re-renders!
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return <div>Total: ${totalPrice}</div>;
}
```

*Rule of thumb:* If you can calculate it during render, **never put it in state**, and **never sync it with `useEffect`**.

---

## 2.6 State Management Best Practices

### 1. Immutability: Never Mutate State Directly
React relies on `Object.is` reference equality to decide if state has changed. If you mutate an object in place, the memory address stays the same, and React may **completely ignore your update**.

```jsx
// ❌ WRONG: Mutating array directly
const [users, setUsers] = useState(['Alice', 'Bob']);
users.push('Charlie');
setUsers(users); // React sees the same array reference, skips render!

// ✅ RIGHT: Creating a new copy using the spread operator
setUsers(prev => [...prev, 'Charlie']);
```

#### Quick Reference for Immutable Updates:
| Operation | ❌ Mutable Anti-pattern | ✅ Immutable Pattern |
| :--- | :--- | :--- |
| **Add item** | `arr.push(item)` | `[...arr, item]` |
| **Remove item** | `arr.splice(index, 1)` | `arr.filter(item => item.id !== id)` |
| **Update item** | `arr[index] = newItem` | `arr.map(item => item.id === id ? { ...item, ...updates } : item)` |
| **Update object field** | `user.age = 25` | `{ ...user, age: 25 }` |
| **Delete object field** | `delete user.age` | `const { age, ...rest } = user; set(rest);` |

### 2. Single Source of Truth & Lifting State Up
When two or more sibling components need access to the same state:
1. Lift the state up to their closest common ancestor.
2. Pass the state down as props.
3. Pass callback functions down so children can request updates.

```
          [Parent Component]
             ▲ State lives here!
             │
     ┌───────┴───────┐
     ▼               ▼
[Sibling A]     [Sibling B]
(Reads state)   (Triggers update callback)
```

---

# PART 2: HOOKS AND SIDE EFFECTS

---

## 3.1 The Rules of Hooks & Internal Architecture

React hooks are special functions that let functional components "hook" into React state and lifecycle features.

### The Two Golden Rules:
1. **Only Call Hooks at the Top Level**:
   - ❌ Never call hooks inside loops, conditionals (`if/else`), or nested functions.
2. **Only Call Hooks from React Function Components or Custom Hooks**:
   - ❌ Never call hooks from regular vanilla JavaScript functions.

### Why? Under the Hood of React Hooks (The Fiber Linked List)
How does React know which state belongs to which `useState` call when you don't pass an ID?
**Answer: React tracks hooks by their exact invocation order!**

Internally, every component instance has a **Fiber node**. That Fiber node holds a singly-linked list of hook objects:

```
Fiber.memoizedState
   │
   ▼
[Hook 1: useState(0)] ──next──► [Hook 2: useEffect()] ──next──► [Hook 3: useState("")]
```

If you put a hook inside an `if` condition:
- On Render 1: The condition is `true` -> 3 hooks run.
- On Render 2: The condition is `false` -> Hook 2 is skipped.
- **Result:** Hook 3 now executes in position 2! React assigns the wrong state to the wrong variable, corrupting the entire component tree.

---

## 3.2 Built-in Hooks Overview

| Hook | Purpose | Return Value | Common Use Case |
| :--- | :--- | :--- | :--- |
| `useState` | Local reactive state | `[value, setValue]` | Form inputs, counters, toggles |
| `useEffect` | External synchronization (side effects) | Cleanup callback or `undefined` | Data fetching, event listeners, timers |
| `useContext` | Reads context provider value | Current context value | Themes, authentication, internationalization |
| `useRef` | Mutable reference that doesn't trigger render | `{ current: T }` | DOM nodes, timer IDs, previous values |
| `useMemo` | Caches calculated values between renders | Memoized value | Heavy filtering, expensive sorting |
| `useCallback` | Caches function definitions between renders | Memoized function | Stable callbacks passed to memoized children |
| `useReducer` | Complex state transitions (Redux-style) | `[state, dispatch]` | Multi-field forms, complex business logic |

---

## 3.3 Managing Side Effects Using `useEffect`

A **Side Effect** is any operation that affects something outside the scope of the component render function:
- Network requests (`fetch`, Axios)
- Directly manipulating the browser DOM (`document.title = ...`)
- Subscriptions (`WebSocket`, browser event listeners)
- Setting timers (`setTimeout`, `setInterval`)

### The Mental Model: "Synchronization, Not Lifecycle"
Do not think of `useEffect` merely as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`. 
Think of `useEffect` as: **"Keep an external system synchronized with current state and props."**

```jsx
import { useEffect, useState } from 'react';

function DocumentTitleUpdater() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This effect synchronizes the browser tab title with our local count:
    document.title = `Clicked ${count} times`;
  }, [count]); // Re-synchronize whenever `count` changes

  return <button onClick={() => setCount(c => c + 1)}>Increment</button>;
}
```

---

## 3.4 Dependency Array Semantics & Effect Cleanup

The second argument to `useEffect` controls when React runs the effect.

```jsx
useEffect(() => {
  /* Effect logic */
}, [dependencies]);
```

### 1. The Three Dependency Behaviors

| Dependency Array | Execution Timing | When to Use |
| :--- | :--- | :--- |
| **No Array** (`useEffect(fn)`) | Runs after **every single render** | Rarely used. Dangerous: calling `setState` inside causes infinite loops! |
| **Empty Array** (`useEffect(fn, [])`) | Runs **once** after initial mount | Setting up persistent subscriptions, initial data fetches |
| **With Values** (`useEffect(fn, [a, b])`) | Runs on mount + when `a` or `b` changes (`Object.is`) | Fetching data when an ID changes, resetting forms |

---

### 2. The Effect Cleanup Function
If your effect sets up anything that persists across time (timers, listeners, sockets, requests), you **MUST** return a cleanup function.

#### Lifecycle of a Cleanup Function:
1. Runs when the component **unmounts** from the screen.
2. Runs **BEFORE** the effect executes again with new dependencies!

```jsx
function MouseTracker() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => setCoords({ x: e.clientX, y: e.clientY });

    // 1. Setup subscription
    window.addEventListener('mousemove', handleMove);

    // 2. Cleanup: remove listener to prevent memory leaks and zombie listeners!
    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []); // Run setup once, run cleanup on unmount

  return <div>Mouse at: {coords.x}, {coords.y}</div>;
}
```

---

### 3. Handling Race Conditions in Data Fetching with AbortController
A common bug occurs when a user clicks between items quickly: Request A starts, Request B starts, but Request A finishes *after* Request B, overwriting the UI with stale data.

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const abortController = new AbortController();
    setLoading(true);

    async function loadUser() {
      try {
        const res = await fetch(`https://api.example.com/users/${userId}`, {
          signal: abortController.signal
        });
        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error("Fetch error:", err);
        }
      } finally {
        setLoading(false);
      }
    }

    loadUser();

    // If userId changes or component unmounts while request is inflight:
    return () => {
      abortController.abort(); // Cancels the HTTP request!
    };
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  return <h1>{user?.name}</h1>;
}
```

---

## 3.5 Shared State with `useContext`

### The Problem: Prop Drilling
Passing props down 5 levels of components when only the deeply nested leaf node needs the value clutter intermediate components with unnecessary props.

### The 3-Step Context Architecture:
```
1. createContext() ──► 2. <Provider value={...}> ──► 3. useContext(Context)
```

```jsx
import { createContext, useContext, useState } from 'react';

// 1. Create the Context with a default value
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

// 2. Provide the Context at a high level in the tree
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consume the Context anywhere deep in the tree
export function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button 
      onClick={toggleTheme}
      style={{ background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}
    >
      Current Theme: {theme} (Click to toggle)
    </button>
  );
}
```

#### Advanced Context Optimization: Splitting Contexts
When a context provider's `value` object changes, **every single component that calls `useContext(MyContext)` re-renders**, even if it only uses a property that didn't change!
To optimize:
- Separate State and Dispatch into two independent contexts:
  - `UserContext` (holds data)
  - `UserDispatchContext` (holds functions)

---

## 3.6 Performance Optimization: `useCallback`, `useMemo`, and `React.memo`

In JavaScript:
- `5 === 5` is `true`.
- `{}` === `{}` is `false` (different object references).
- `(() => {}) === (() => {})` is `false` (different function references).

Every time a component re-renders, all functions and objects declared inside it are **re-created as brand-new instances**.

---

### 1. `useMemo`: Caching Computed Values
Caches the *result* of an expensive calculation between renders:

```jsx
import { useMemo } from 'react';

function FilterList({ products, searchQuery }) {
  // ❌ Without useMemo: filters 50,000 items on EVERY single render
  // ✅ With useMemo: only runs when `products` or `searchQuery` changes
  const filteredProducts = useMemo(() => {
    console.log("Filtering expensive product list...");
    return products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [products, searchQuery]);

  return <ul>{filteredProducts.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

---

### 2. `useCallback`: Caching Function Instances
Caches a *function reference* so it stays identical across re-renders:

```jsx
import { useState, useCallback } from 'react';

function Parent() {
  const [count, setCount] = useState(0);

  // Without useCallback: handleDelete is a NEW function instance every time Parent renders
  // With useCallback: handleDelete reference remains STABLE across renders
  const handleDelete = useCallback((id) => {
    console.log("Deleted item:", id);
  }, []); // Empty deps = stable reference forever

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Parent Count: {count}</button>
      <MemoizedChild onDelete={handleDelete} />
    </div>
  );
}
```

---

### 3. Pairing with `React.memo`
`useCallback` alone does NOT make your app faster! It is only beneficial when passed to a child component that is wrapped in **`React.memo`**.

```jsx
import React from 'react';

// React.memo performs a shallow comparison of props.
// If props didn't change, it SKIPS re-rendering Child!
const MemoizedChild = React.memo(function Child({ onDelete }) {
  console.log("Child re-rendered!");
  return <button onClick={() => onDelete(1)}>Delete</button>;
});
```

#### Summary Cheat Sheet:
| Tool | What it Memoizes | Signature | Primary Goal |
| :--- | :--- | :--- | :--- |
| **`React.memo`** | A Component | `React.memo(Component)` | Prevents child from re-rendering if its props are identical. |
| **`useMemo`** | A Value / Calculation | `useMemo(() => compute(), [deps])` | Skips heavy calculations on re-render. |
| **`useCallback`** | A Function Definition | `useCallback(() => { ... }, [deps])` | Keeps function identity stable so `React.memo` children don't re-render. |

---

## 3.7 Custom Hooks for Logic Reuse

A **Custom Hook** is simply a JavaScript function whose name starts with **`use`** and that can call other React hooks.

### Core Principle:
> Custom hooks share **stateful logic**, NOT state itself.  
> Every component that invokes a custom hook receives an entirely independent, isolated copy of that state.

---

### Real-World Custom Hook 1: `useWindowSize`
Tracks browser viewport dimensions with automatic resize cleanup:

```jsx
import { useState, useEffect } from 'react';

export function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

// Usage in any component:
function Header() {
  const { width } = useWindowSize();
  return <header>Screen Width: {width}px {width < 768 ? "(Mobile)" : "(Desktop)"}</header>;
}
```

---

### Real-World Custom Hook 2: `useFetch`
Handles API lifecycle (data, loading state, error state, abort signal):

```jsx
import { useState, useEffect } from 'react';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then(data => setData(data))
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// Usage:
function PostList() {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{posts.slice(0, 5).map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

---

## 3.8 Common Pitfalls, Stale Closures & Anti-Patterns

### 1. The Infinite Loop Trap in `useEffect`
```jsx
// ❌ ANTI-PATTERN: Infinite render loop!
function BadCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // 1. setCount triggers a re-render
    // 2. Component re-renders
    // 3. Effect runs again because count changed
    // 4. Infinite loop crashes the browser!
    setCount(count + 1);
  }, [count]);
}
```

---

### 2. The Stale Closure Bug
JavaScript functions retain access to the variables defined in their scope at the time of creation (closure).

```jsx
// ❌ BUG: Stale Closure
function StaleTimer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      // This callback closed over `count` when count was 0!
      // Every second it computes: setCount(0 + 1)
      setCount(count + 1); 
    }, 1000);

    return () => clearInterval(id);
  }, []); // Empty deps: effect never re-runs, count stays forever 0 inside the interval!

  return <h1>{count}</h1>; // Shows 1 and NEVER increases further!
}

// ✅ FIX: Use updater function `prev => prev + 1`
useEffect(() => {
  const id = setInterval(() => {
    setCount(prev => prev + 1); // Always reads latest pending state!
  }, 1000);
  return () => clearInterval(id);
}, []);
```

---

### 3. Declaring Objects/Functions Directly in Dependencies
```jsx
// ❌ WRONG: `options` is a new object on every render!
function BadSearch() {
  const [query, setQuery] = useState("");
  const options = { threshold: 5 }; // New reference each render!

  useEffect(() => {
    performSearch(query, options);
  }, [query, options]); // Re-runs on EVERY single render!
}

// ✅ RIGHT: Move non-reactive objects outside component or into useMemo
const OPTIONS = { threshold: 5 }; // Stable reference outside render
```

---

# 4. Self-Assessment & Interview Mastery Questions

### Q1: Why can't we call hooks inside an `if` block?
**Answer:** React does not store hook states by name or key; it stores them in an ordered singly-linked list on the component's Fiber node. Skipping a hook inside a condition breaks the sequential index, causing all subsequent hooks to read the wrong state or crash.

---

### Q2: What will this code print to the console when the button is clicked once?
```jsx
function Quiz() {
  const [val, setVal] = useState(10);

  const handleClick = () => {
    setVal(val + 5);
    setVal(prev => prev + 10);
    setVal(val + 1);
    console.log(val);
  };

  return <button onClick={handleClick}>Value: {val}</button>;
}
```
**Answer:**
- **Console output:** `10` (Because state in the current render is a snapshot; `setVal` does not mutate `val` synchronously).
- **Final rendered value on button:** `11`.
  - Queue evaluation:
    1. `setVal(10 + 5)` -> pending = 15
    2. `setVal(prev => prev + 10)` -> pending = 15 + 10 = 25
    3. `setVal(10 + 1)` -> replaces pending with 11!

---

### Q3: When does an effect's cleanup function run?
**Answer:**
1. Just before the component **unmounts** from the DOM.
2. **Before the effect re-runs** with updated dependencies.

---

### Q4: Does `useCallback` make your code faster on its own?
**Answer:** No. Calling `useCallback` carries overhead: instantiating the hook, allocating dependency arrays, and comparing dependencies on each render. It only improves performance when passing stable callbacks to child components optimized with `React.memo` or when the callback is a dependency in another hook's dependency array.

