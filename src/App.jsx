import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Project from './components/Project'
import Skills from './Components/Skills'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>hello</h1>
    <Home/>
    <About/>
    <Contact/>
    <Project/>
    <Skills/>
    <h4>hii</h4>
    </>
  )
}

export default App
  