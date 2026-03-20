import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import LocationPage from "./pages/LocationPage"
import LocationDetails from "./pages/LocationDetails"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Admin Dashboard */}
        <Route path="/admin" element={<Dashboard />} />

        {/* Location Pages */}
        <Route path="/location/:city" element={<LocationPage />} />

        {/* Listing Details */}
        <Route path="/listing/:id" element={<LocationDetails />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App
