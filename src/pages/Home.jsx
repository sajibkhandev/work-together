import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { activeuser } from '../slices/activeuserSlice'

const Home = () => {
  let data =useSelector(state=>state.activeuserinfo.value)
  const dispatch=useDispatch()
  let navigate=useNavigate()
  console.log(data);

  useEffect(()=>{
    if(data==null){
      navigate('/login')
    }

  },[])

  let handleLogout=()=>{
    dispatch(activeuser(null))
    navigate('/login')
  }
  
  return (
    <div>Home
      <button onClick={handleLogout} className='py-1 px-4 bg-purple-500 text-white'>Logout</button>
    </div>
  )
}

export default Home