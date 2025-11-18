import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import CreateMyrun from './pages/CreateMyrun'
import ShowAllMyRun from './pages/ShowAllMyRun'
import UpdateMyrun from './pages/UpdateMyrun'
import React from 'react'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-myrun" element={<CreateMyrun />} />
        <Route path="/show-all-myrun" element={<ShowAllMyRun />} />
        <Route path="/update-myrun/:id" element={<UpdateMyrun />} />
      </Routes>
    </BrowserRouter>
  )
}
