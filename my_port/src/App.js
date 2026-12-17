import React from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import One from './Component/One'
import Main from './Component/Main'
import Two from './Component/Two'
import Three from './Component/Three'
import Four from './Component/Four'
import Projects from './Component/Projects'


function App() {
  return (
    <>
      <Router>
        <Main/>
      <Routes>
        <Route path='/' element={<One/>}/>
        <Route path='/two' element={<Two/>}/>
        <Route path='/three' element={<Three/>}/>
        <Route path='/four' element={<Four/>}/>
        <Route path='/projects' element={<Projects/>}/>
      </Routes>
      </Router>
    </>
  )
}

export default App
