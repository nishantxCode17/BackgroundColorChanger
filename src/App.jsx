import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [color, setcolor] = useState("white")

  function changeColor(color){
    setcolor(color)
  }
  return (
    <>
    <div className=' fixed w-full min-h-screen flex justify-center gap-3 items-end'
    style={{backgroundColor: color}}>
    <button onClick={() => changeColor('red')}
    className='bg-red-500 w-24 py-2 rounded-md text-white mb-10'>Red</button>
    <button onClick={() => changeColor('green')}
    className='bg-green-500 w-24 py-2 rounded-md text-white mb-10'>Green</button>
    <button onClick={() => changeColor('blue')}
    className='bg-blue-500 w-24 py-2 rounded-md text-white mb-10'>Blue</button>
    <button onClick={() => changeColor('white')}
    className='bg-blue-300 w-24 py-2 rounded-md text-black mb-10'>Reset</button>
    </div>
    </>
  )
}

export default App
