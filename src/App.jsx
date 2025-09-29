import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './componets/Home'
import { Route, Routes } from 'react-router-dom'
import Details from './componets/Details'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/Details/:id'element={<Details/>}></Route>
      </Routes>
    </>
  )
}

export default App
