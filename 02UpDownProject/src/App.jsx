import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { use } from 'react'

function App() {
  const [counter, setCount] = useState(15)
 
const addcount= ()=>{
if(counter<20){
  setCount(counter+1)
}
else{
  setCount(0)
}
}

const removeCount=()=>{

  if(counter>=0){
setCount(counter-1)
  }else{
    setCount(0)
  }
}

  return (
    <>
<h2>values{counter}</h2>
    <button onClick={addcount}>add values{counter}</button>
    <br />
    <br />
    <button onClick={removeCount}>remove values{counter}</button>
    </>
  )
}

export default App
