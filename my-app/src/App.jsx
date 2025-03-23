import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home'
import  SeatLayoutForm from './moviedata'
import HandleData from './data'
import Movie from './movie'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
   <Movie/>
    
    </>
  )
}

export default App
