import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

export default function Header() {
  
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AppBar position="static" color="primary" sx={{ width: '100%' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Portfolio
        </Typography>
     
        {/* Buttons scroll to sections */}
        <Button color="inherit" onClick={() => scrollToSection("profile-0")}>Profiles</Button>
        <Button color="inherit" onClick={() => scrollToSection("loginsignup")}>LogIn</Button>
        
      </Toolbar>
    </AppBar>
  );
}
