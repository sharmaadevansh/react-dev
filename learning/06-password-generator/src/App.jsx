
import { useState, useCallback, useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [password, setPassword] = useState('')
// ref hook 

  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (numberAllowed) {
      str += '0123456789'
    }

    if (characterAllowed) {
      str += '!@#$%^&*()_+'
    }

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, characterAllowed])

  useEffect(() => {
    passwordGenerator()
  }, [passwordGenerator])

  return (
    <div className="w-full max-w-md mx-auto shadow-lg rounded-lg px-6 py-8 my-10 bg-gray-800">

      <h1 className="text-2xl font-bold text-center text-orange-500 mb-6">
        Password Generator
      </h1>

      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          readOnly
          className="w-full px-3 py-2 outline-none bg-white"
          ref={passwordRef}
        />

        <button
          type="button"
          className="bg-blue-600 text-white px-4 py-2"
          onClick={() => navigator.clipboard.writeText(password)}
        >
          Copy
        </button>
      </div>

      <div className="flex flex-col gap-4 text-white">

        <div className="flex items-center gap-3">
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />

          <label>Length: {length}</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed(prev => !prev)}
          />

          <label>Include Numbers</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={characterAllowed}
            onChange={() => setCharacterAllowed(prev => !prev)}
          />

          <label>Include Special Characters</label>
        </div>

      </div>

      <button
        type="button"
        onClick={passwordGenerator}
        className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg"
      >
        Generate Password
      </button>

    </div>
  )
}

export default App
