import React, { useState } from 'react'
import {Box, Button , InputLabel , TextField , Typography} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const CreateBlog = () => {
const id = localStorage.getItem('userId')
const navigate = useNavigate()
const [inputs,setInputs] = useState({
    title:'',
    description:'',
    image:'',
})

//handle input changes
const handleChange = (e) =>{
    setInputs((prevState)=>({
       ...prevState,
        [e.target.name]: e.target.value
    }))
}

// handle form Submmission
const handleSubmit = async (e) => {
    e.preventDefault()
    try{
        const {data} = await axios.post("/api/v1/blog/create-blog",{
            title: inputs.title,
            description: inputs.description,
            image: inputs.image,
            user: id
        })
        if(data?.success){
            toast.success('Blog Created Successfully.')
            navigate('/user-blogs')
        }
    }catch(error){
        console.error(error)
        toast.error('Failed to create blog. Please try again later.')
    }
}


    return (
    <>
       <form onSubmit={handleSubmit}>
        <Box
        width={"50%"}
        border={3}
        borderRadius={10}
        padding={3}
        margin={"auto"}
        boxShadow={"10px 10px 20px #ccc"}
        display={"flex"}
        flexDirection={"column"}
        marginTop={"30px"}
        >
        <Typography
         variant={"h2"}
         textAlign={"center"}
         fontWeight={"bold"}
         padding={3}
         color='gray'>Create a New Blog</Typography>
        <InputLabel 
        sx={{md:1,mt:2,fontSize: "24px", fontWeight: "bold"}}
        >
         Title
        </InputLabel>
        <TextField 
        name='title'
        type='text'
         value={inputs.title}
         margin='normal'
         placeholder={"Enter Blog Title"} 
         variant={"outlined"}
         onChange={handleChange}
         required
         />
        <InputLabel 
        sx={{md:1,mt:2,fontSize: "24px", fontWeight: "bold"}}
        >
         Description
        </InputLabel>
        <TextField 
        name='description'
        type='text'
        value={inputs.description}
         margin='normal'
         placeholder={"Enter Blog Description"} 
         variant={"outlined"}
         onChange={handleChange}
         required
         />
        <InputLabel 
        sx={{md:1,mt:2,fontSize: "24px", fontWeight: "bold"}}
        >
         Image
        </InputLabel>
        <TextField 
        name='image'
        type='text'
        value={inputs.image}
         margin='normal'
         placeholder={"Enter Blog Image URL"} 
         variant={"outlined"}
         onChange={handleChange}
         required
         />
        <Button 
        type="submit"
        color="primary"
        variant="contained"
        sx={{mt:3, width:"100%"}}
        >
            SUBMIT
        </Button>
        
        </Box>
        </form>       
    </>
  )
}

export default CreateBlog
