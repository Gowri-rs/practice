import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import DashBoard from './components/DashBoard'
import AddFeedback from './components/AddFeedback'
import EditFeedback from './components/EditFeedback'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<DashBoard/>} />
      <Route path="/add" element={<AddFeedback/>} />
      <Route path="/edit/:id" element={<EditFeedback/>}/>    </Routes>
    </>
  )
}

export default App