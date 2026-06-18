import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Button from '@mui/material/Button';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom'; // Assuming you use react-router





export default function Dashboard(props) {

const navigate = useNavigate(); 

  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

   const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:4000/logout', {
        method: 'POST',
        credentials: 'include', // CRITICAL: Sends the cookie to the server to be cleared
      });

      if (response.ok) {
        // Clear any local user data you might have
        localStorage.removeItem('user'); 
        // Redirect to login page
        navigate('../login'); 
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <Box sx={{ p: 2, textAlign: 'right' }}>
        <Button onClick={toggleDrawer(false)}>
          <ArrowBackIosIcon/>
        </Button>
      </Box>
      <List>
        {['Dashboard', 'Create new poll', 'View My polls', 'Discover polls'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton href= {"/"+text.replaceAll(" ", "")}>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <CssBaseline />
      <MuiAppBar position="fixed" >
        <Toolbar sx={{ justifyContent:'space-between', backgroundColor:"black"}}>
        <Box>
			  <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={toggleDrawer(true)}
            edge="start"
           
          >
            <MenuIcon />
			  <Typography  sx={{ ml: 3 }} variant="h6" noWrap component="div">
            {props.name}
          </Typography>
          </IconButton>
        
		</Box>
		    <Button onClick={handleLogout} variant='h5'  sx={{  }} >
            Logout
          </Button>

        </Toolbar>
      </MuiAppBar>
      <Toolbar /> {/* This is necessary to push content below the AppBar */}
      <Drawer

        open={open}
        onClose={toggleDrawer(false)}
      >
        {DrawerList}
      </Drawer>

    </Box>
  );
}