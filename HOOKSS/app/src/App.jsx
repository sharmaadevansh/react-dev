
import './App.css'

function App() {
  let counter = 5;

  return (
    <> 
    <h1>Devansh Sharma
      </h1>
    <h2> Counter value : {counter} </h2>
    <button onClick = {() => {
      console.log(counter);
      counter++}} > Add Value </button> 

  
    <br />
    <button onClick = {() => {
      console.log(counter);
      counter--;
    }}> remove Value</button> 

      </>
  )
};

export default App
