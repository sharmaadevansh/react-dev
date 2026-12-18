import { useState } from 'react'

function App() {
  const [color, setColor] = useState("red")

  return (
    <div
      style={{
        backgroundColor: color,
        width: "100%",
        height: "100vh",
        transition: "background-color 0.3s"
      }}
    >
      <button onClick={() => setColor("blue")}>
        Blue
      </button>

      <button onClick={() => setColor("green")}>
        Green
      </button>

      <button onClick={() => setColor("yellow")}>
        Yellow
      </button>
    </div>
  )
}

export default App