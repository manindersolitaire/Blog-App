import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import {Box, Typography , TextField , Button} from '@mui/material'
import axios from 'axios'

import { toast } from'react-hot-toast';

const Register = () => {
  const navigate = useNavigate()

  const [inputs,setInputs] = useState({
    name:'',
    email:'',
    password:''
  })

  //handle input changes
  const handleChange = (e)=>{
    setInputs((prevState)=>({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }
  // handle form Submmission

  const handleSubmit = async (e)=>{
    e.preventDefault()
    try{
       const {data} = await axios.post(`/api/v1/user/register`, {
        username: inputs.name,
        email: inputs.email,
        password: inputs.password
       })
       if(data){
        toast.success('Registration Successful. Please Login.')
        navigate('/login')
       }
    }
    catch(error){
      console.error(error)
      toast.error('Failed to register. Please try again later.')
      navigate('/register')
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Box 
        maxWidth={600}
        display={"flex"}
        flexDirection={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        margin={"auto"}
        marginTop={5}
        boxShadow={"10px 10px 20px #ccc"}
        padding={3}
        borderRadius={5}>
          <Typography 
          variant={"h4"}
          sx={{textTransform:"uppercase"}}
          padding={3}
          textAlign={"center"}
          >Register</Typography>
          <TextField placeholder='Name'
          name="name" type='text' margin='normal' value={inputs.name} onChange={handleChange} required/>
          <TextField placeholder='Email'
          name="email" type='email' margin='normal' value={inputs.email} onChange={handleChange} required/>
          <TextField placeholder='Password'
          name="password" type='password' margin='normal' value={inputs.password} onChange={handleChange} required/>
          <Button type='submit' variant='contained' color='primary'>Register</Button>
          <Button onClick={()=>navigate("/login")} sx={{borderRadius: 3, marginTop: 3}}>Already Registred ? Please Login</Button>
        </Box>
      </form>
    </>
  )
}

export default Register
