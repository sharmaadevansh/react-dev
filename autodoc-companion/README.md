# AutoDoc Companion 📖

A live learning VS Code extension that automatically watches what you type in your codebase and generates a parallel `<filename>.readme.md` file filled with study notes, concept explanations, mental models, and best practices.

---

## ⚡ How It Works

1. **Debounced Live Typing (`onDidChangeTextDocument`)**:
   - As you type code (e.g. in `App.jsx`), a 2.5-second timer starts.
   - When you pause typing, AutoDoc inspects the code and updates `App.jsx.readme.md`.
2. **On-Save Instant Update (`onDidSaveTextDocument`)**:
   - Whenever you press `Ctrl + S`, the documentation updates instantly.
3. **Loop Prevention Guard**:
   - Automatically ignores `.readme.md`, `.md`, `node_modules`, and `.git` files so it will never enter an infinite loop.
4. **Dual Generation Modes**:
   - **Offline Mode (Zero Setup)**: Detects React hooks (`useState`, `useEffect`, etc.), event handlers, async/await, array transforms, and writes comprehensive study notes.
   - **AI Mode (Optional)**: If you provide a free Gemini API key in VS Code Settings, it calls Gemini to generate tailored, line-by-line tutor explanations!

---

## 🚀 How to Run & Test It

1. In VS Code, open the folder:  
   `c:\Users\sharm\Desktop\react-dev\autodoc-companion`
2. Press **`F5`** (or go to **Run & Debug** > Click **Run AutoDoc Extension**).
3. A new **Extension Development Host** VS Code window will pop up.
4. In that new window, open any project file (for example, a `.jsx` or `.js` file).
5. Start typing React hooks or event code like:
   ```jsx
   const [count, setCount] = useState(0);
   useEffect(() => { ... }, []);
   ```
6. Stop typing for 2.5 seconds or press `Ctrl + S`.
7. Notice that a parallel `App.jsx.readme.md` is automatically created right beside it!

---

## ⚙️ Configuration Options

Open VS Code Settings (`Ctrl + ,`) and search for **AutoDoc**:

- `autodoc.enabled`: Toggle live generation on/off (default: `true`).
- `autodoc.debounceDelayMs`: Milliseconds to wait after typing stops (default: `2500`).
- `autodoc.triggerOnSave`: Generate immediately upon saving (default: `true`).
- `autodoc.openSideBySide`: Open the preview side-by-side automatically (default: `false`).
- `autodoc.geminiApiKey`: Add a Gemini API key for deep AI explanations (default: `""`).
