import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const[counter,settCounter]=useState(0)
  const [Data,setData]=useState(0)


  useEffect(()=>{
    handal();
  }),[]
 


  function handal(){
    console.log("hello function call");
    
  }
  function dataCall(){
    console.log("Data Call");
    
  }
  return (
    <>

        
        <button onClick={()=>{settCounter(counter+1)}}>{counter}</button>
        <button onClick={()=>(setData(Data+1))}>{Data}</button>
    </>
  )
}

export default App
