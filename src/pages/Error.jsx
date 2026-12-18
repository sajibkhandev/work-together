import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Error = () => {
   let data =useSelector(state=>state.activeuserinfo.value)
  let navigate=useNavigate()

    useEffect(()=>{
    if(data==null){
      navigate('/login')
    }

  },[])
  return (
    <div><h1 className='text-center text-red-400 py-10 text-5xl'>404 Not Found</h1></div>
  )
}

export default Error