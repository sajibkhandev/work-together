import React from 'react'
import Grid from '@mui/material/Grid';
import { Link, Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <Grid container spacing={2}>

        <Grid size={2}>
          <ul>
            <Link to="/dashboard"><li>Dashboad</li></Link>
            <Link to="/myproject"> <li>My Project</li></Link>
            <Link to="/teammember"> <li>Team Member</li></Link>
            <Link to="/teamrequest"><li>Team Request</li></Link>
            <Link to="/profile"><li>Profile</li></Link>
            
           
           
            
            
          </ul>
        </Grid>

        <Grid size={10}>
          <Outlet/>
        </Grid>
       
      </Grid>
  )
}

export default RootLayout