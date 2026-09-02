import React from 'react'
import Card from './components/card.jsx'
import Navbar from './components/Navbar.jsx'
const App= ()=>{
  
  const user = "Devansh Sharma";
  const age = 20;
  return(
    <div>
    <Navbar />
    <Card />
    <Card />
    </div>
  )
}
export default App