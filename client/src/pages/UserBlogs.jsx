import React, {useState , useEffect} from 'react'
import axios from 'axios'
import BlogCard from '../components/BlogCard'

const UserBlogs = () => {
    const [blogs, setBlogs] = useState([])


    // get user blogs 
    const getUserBlogs = async() => {
        
        try{
            const id = localStorage.getItem('userId')
            const {data} = await axios.get(`/api/v1/blog/user-blog/${id}`)
            console.log(data)
            if(data?.success){
                setBlogs(data?.userBlog.blogs)
            }
        }
        catch(error){
            console.log('Error fetching user blogs')
        }
    }
    useEffect(() => {
        getUserBlogs()
    },[])

    return (
    <div>
     {blogs && blogs.length > 0 ? (
        blogs.map((blog)=>(
            <BlogCard 
             id={blog._id}
             title={blog?.title} description={blog?.description} image={blog?.image}
             time={blog.createdAt}
             username={blog.user}
             />
        ))
     ):(
        <h1>No blogs found for this user</h1>
     )}
    </div>
  )
}

export default UserBlogs
