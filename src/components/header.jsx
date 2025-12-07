import React from "react";
import Logo from '../assets/react.svg';
import { AppBar, Toolbar, Typography, Button, Avatar } from "@mui/material";

export default function Header() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AppBar position="sticky" color="primary" sx={{ width: '100%' }}>
      <Toolbar>
        <Avatar src={Logo} alt="Logo" sx={{ width: 50, height: 50, borderRadius: "50%" }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Portfolio
        </Typography>
        <Button color="inherit" onClick={() => scrollToSection("profile-0")}>Profiles</Button>
        <Button color="inherit" onClick={() => scrollToSection("loginsignup")}>LogIn</Button>
      </Toolbar>
    </AppBar>
  );
}
