import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import '../App.css'
import Button from '@mui/material/Button';
import { jwtDecode } from "jwt-decode";
	


function dashboardTopButtons({ user }) {
 console.log("Current User:", user);
  
  return (
    <Box sx={{ flexGrow: 1, marginTop:"20px" }}>
<p>
    ss  {user.userId}
</p>
   
      <Grid user={user} container justifyContent={'space-around'} >

        <Grid className='dashboardTopButtonsGrid' size={{xl:3,md:3,xs:6}}>
          <Button className='dashboardTopButtons' variant="contained">Contained</Button>
        </Grid>
        <Grid className='dashboardTopButtonsGrid'  size={{xl:3,md:3,xs:6}}>
          <Button  className='dashboardTopButtons' variant="contained">Contained</Button>
        </Grid>
        <Grid className='dashboardTopButtonsGrid' size={{xl:3,md:3,xs:6}}>
          <Button  className='dashboardTopButtons' variant="contained">Contained</Button>
        </Grid>
        <Grid className='dashboardTopButtonsGrid' size={{xl:3,md:3,xs:6}}>
          <Button  className='dashboardTopButtons' variant="contained">Contained</Button>
        </Grid>
      </Grid>
    </Box>
  );
}

export default dashboardTopButtons;