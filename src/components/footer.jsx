import React from "react";
import { Box, Container, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer"  sx={{ bgcolor: "primary.main", color: "white", py: 3, mt: "auto" , width: '100%'}}>
      <Container maxWidth="lg">
        <Typography variant="body1" align="center">
          © 2025 My Website. All rights reserved.
        </Typography>
        <Typography variant="body2" align="center">
          <Link href="#" color="inherit" underline="hover">Privacy Policy</Link> | 
          <Link href="#" color="inherit" underline="hover">Terms of Service</Link>
        </Typography>
      </Container>
    </Box>
  );
}
