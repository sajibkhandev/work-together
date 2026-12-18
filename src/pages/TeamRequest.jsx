import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const TeamRequest = () => {
   let data =useSelector(state=>state.activeuserinfo.value)
  let navigate=useNavigate()

   useEffect(()=>{
    if(data==null){
      navigate('/login')
    }

  },[])
  return (
    <div>TeamRequest</div>
  )
}

export default TeamRequest