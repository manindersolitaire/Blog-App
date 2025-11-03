import Header from "./components/Header"
import {Routes, Route} from "react-router-dom"
import Blogs from "./pages/Blogs"
import Login from "./pages/Login"
import Register from "./pages/Register"
import CreateBlog from "./pages/CreateBlog"
import {Toaster} from "react-hot-toast"
import UserBlogs from "./pages/UserBlogs"
import BlogDetails from "./pages/BlogDetails"

function App() {
   return (
    <>
     <Header/>
    <Toaster />
     <Routes>
      <Route path="/" element={<Blogs/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/create-blog" element={<CreateBlog/>}/>
      <Route path="/user-blogs" element={<UserBlogs/>} exact/>
      <Route path="/blog-details/:id" element={<BlogDetails/>}/>
     </Routes>
    </>
  )
}

export default App
