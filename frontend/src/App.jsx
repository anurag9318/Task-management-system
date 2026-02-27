import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'

import './App.css'
import Nav from './component/Nav'
import Home from './component/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import GetTodo from './component/GetTodo'
import CreateTodo from './component/CreateTodo'
import UpdateTodo from './component/Update'
import ProtectedRoute from './authGuard/ProtectedRoute'
import PublicRoute from './authGuard/PublicRoute'
import Dashboard from './component/Dashboard.jsx'
import CompleteTodo from './component/CompleteTodo.jsx'



function App() {
  return (
    <>
    <BrowserRouter>
     <Nav/>
     
    <Routes>
      <Route path="/" element={<PublicRoute><Home/></PublicRoute>}/>
      <Route path="/createTodo" element={ <ProtectedRoute><Dashboard><CreateTodo/></Dashboard></ProtectedRoute>}/>
      <Route path="/getTodo" element={<Dashboard><GetTodo/></Dashboard>}/>
      <Route path="/updateTodo" element={<Dashboard><UpdateTodo/></Dashboard>}/>
      <Route path="/completedTodo" element={<Dashboard><CompleteTodo/></Dashboard>}/>

    </Routes>
    </BrowserRouter>
    </> 
  )
}

export default App
