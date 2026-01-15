import { useState } from 'react'
import ToDo from './pages/ToDo'
import './App.css'
import { Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import NavBar from './pages/NavBar'
function App() {

  return (
    <>
    <div>
    <NavBar></NavBar>
    <main className='main_content'>
      <Routes>
        <Route path="/" element={<ToDo></ToDo>}></Route>
        <Route path="/Home" element={<Home></Home>}></Route>
      </Routes>
    </main>
    </div>
    </>
  )
}


export default App
