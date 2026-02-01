import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './App.css'
import Nav from './component/Nav'
import Home from './component/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import GetTodo from './component/GetTodo'
import CreateTodo from './component/CreateTodo'
import UpdateTodo from './component/Update'

function App() {
  return (
    <>
    <BrowserRouter>
     <Nav/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/createTodo" element={<CreateTodo/>}/>
      <Route path="/getTodo" element={<GetTodo/>}/>
      <Route path="/updateTodo" element={<UpdateTodo/>}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
