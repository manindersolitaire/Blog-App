import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'
import axios from 'axios'

const Blogs = () => {
  const [blogs,setBlogs] = useState([])

  // get all blogs
  const getAllBlogs = async()=>{
    try{
         const {data} = await axios.get("/api/v1/blog/all-blog")
         if(data?.success){
          setBlogs(data.blogs)
         }
    }
    catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    getAllBlogs()
  },[])
  console.log(blogs)

  return (
    <div>
      {blogs && blogs.map((blog)=>(

            <BlogCard 
            bid={blog._id}
            isUser={localStorage.getItem('userId')=== blog?.user?._id}
            title={blog?.title} description={blog?.description} image={blog?.image} username={blog?.user?.username}
            time={blog.createdAt}/>
      ))}
        
    </div>
  )
}

export default Blogs
