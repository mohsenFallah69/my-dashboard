import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from '@/pages/Home'
import UsersPage from "./pages/Users";
import PostsPage from "./pages/Posts";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/users" element={<UsersPage />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
