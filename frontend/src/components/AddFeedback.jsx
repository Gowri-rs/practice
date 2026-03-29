import React from 'react'
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

const AddFeedback = () => {
    const navigate = useNavigate();
    const [feedback , setFeedback] = useState({
        CourseName : "",
        Comments: "",
        Rating : ""
    })

    const handlechange = (e) => {
        setFeedback({
        ...feedback , [e.target.name] : e.target.value
    })}

    const handleSubmit = async(e) =>{
        e.preventDefault();
     try {
        await axios.post("http://localhost:5000/feedback/add" , feedback)
        alert ("feedback added")
        navigate("/")
        
     } catch (error) {
        console.log(error)
     }
    }
    
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
      display='flex'
      flexDirection='column'
      alignItems='center'
    >
      <TextField id="outlined-basic" label="Course Name" variant="outlined" name='CourseName' onChange={handlechange} />
      <TextField id="outlined-basic" label="Comments" variant="outlined" name='Comments' onChange={handlechange} />
      <TextField id="outlined-basic" label="Rating" variant="outlined" name='Rating' onChange={handlechange} />
      <Button variant="contained"  onClick={handleSubmit}>Submit</Button>

    </Box>
  )
}

export default AddFeedback