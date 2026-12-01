import { BrowserRouter, Routes, Route } from "react-router";
import Home from '@/Pages/Home'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="about" element={<Users />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
