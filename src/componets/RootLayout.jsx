import React from 'react'
import Grid from '@mui/material/Grid';
import { Outlet } from 'react-router-dom';
import Sideber from './Sideber'

const RootLayout = () => {
  return (
    <Grid container spacing={2}>
        <Grid size={2}>
          <Sideber/>
        </Grid>
        <Grid size={10}>
          <Outlet/>
        </Grid>
       
      </Grid>
  )
}

export default RootLayout