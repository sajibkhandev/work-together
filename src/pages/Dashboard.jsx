import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { activeuser } from '../slices/activeuserSlice'


const Dashboard = () => {
  let data =useSelector(state=>state.activeuserinfo.value)
  const dispatch=useDispatch()
  let navigate=useNavigate()
  console.log(data);

  useEffect(()=>{
    if(data==null){
      navigate('/login')
    }

  },[])

  // let handleLogout=()=>{
  //   dispatch(activeuser(null))
  //   navigate('/login')
  // }


  
  return (
    <div>
      Dashboard
       
     
    </div>
  )
}

export default Dashboard