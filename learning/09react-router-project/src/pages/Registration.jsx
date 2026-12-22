import {useState} from 'react'
import {useRef} from 'react'
function Registration(){
    const [name ,setName] = useState("");
    const nameRef = useRef(null);
    const [submittedName, setSubmittedName] = useState("");
function handlesubmit(){
    console.log(nameRef.current.value);
    setSubmittedName(nameRef.current.value);
}

    return(
    <>
    <div>

    <h1> Student Registration</h1>
    <input type="text"
    placeholder='Enter your Name'
    value={name}
    onChange={(e)=>setName(e.target.value)}/>  

    <p> Your name: {name}</p>  

    
    </div>
    <div>

    <h1> useref </h1>
    <input type="text"
    placeholder='enter your name' 
    ref={nameRef}
    />

    <button onClick={handlesubmit}>Submit</button>
    <p> Submitted name: {submittedName}</p>
    </div>

    </>
    )


}
export default Registration;