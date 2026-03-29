import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import axios from 'axios';

const EditFeedback = () => {

    const {id} = useParams();

    const navigate = useNavigate();

    const [edit,setEdit] = useState({
        CourseName: "",
        Comments:"",
        Rating: ""
    })

    const handleChange = (e) =>{
        setEdit({
            ...edit, [e.target.name]: e.target.value
        })
    }

   const fetchSingleData = async() =>{
    try{
        const res = await axios.get(`http://localhost:5000/feedback/${id}`)
        setEdit(res.data)
    } catch(error){
        console.log(error)
    }
}

    useEffect(()=>{
        fetchSingleData()
    }, [])

    const handleSubmit = async() =>{
        await axios.put(`http://localhost:5000/feedback/${id}`, edit)
        navigate("/")
    }




  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
      display = 'flex'
      flexDirection = 'column'
      alignItems= 'center'
    >
      <TextField id="outlined-basic" label="Outlined" variant="outlined" name='CourseName' value={edit.CourseName} onChange={handleChange} />
      <TextField id="outlined-basic" label="Outlined" variant="outlined" name='Comments' value={edit.Comments} onChange={handleChange} />

      <TextField id="outlined-basic" label="Outlined" variant="outlined" name='Rating' value={edit.Rating} onChange={handleChange} />

      <Button variant="contained" onClick={handleSubmit}>Submit</Button>

    </Box>
    
  )
}

export default EditFeedback